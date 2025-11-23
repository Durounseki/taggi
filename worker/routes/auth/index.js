import { Hono } from "hono";
import { sign, verify } from "hono/jwt";
import { getCookie, setCookie, deleteCookie } from "hono/cookie";
import { hashPassword, verifyPassword } from "./crypto.js";
import { PrismaClient } from "@prisma/client";
import { PrismaD1 } from "@prisma/adapter-d1";

const app = new Hono();

async function linkTag(prisma, qrId, userId) {
  if (!qrId) return;
  try {
    const tag = await prisma.tag.findUnique({ where: { uniqueQrId: qrId } });
    if (tag && tag.status === "UNCLAIMED") {
      await prisma.tag.update({
        where: { uniqueQrId: qrId },
        data: {
          userId: userId,
        },
      });
    }
  } catch (error) {
    console.error("Failed to link tag:", error);
  }
}

export const authenticate = async (c, next) => {
  const token = getCookie(c, "auth_token");
  if (!token) {
    return c.json({ error: "Unauthorized" }, 401);
  }

  try {
    const secret = c.env.JWT_SECRET;
    if (!secret) throw new Error("JWT_SECRET is not configured.");

    const payload = await verify(token, secret);

    c.set("userId", payload.sub);
    c.set("userRole", payload.role);

    await next();
  } catch (error) {
    return c.json({ error: `Invalid or expired token: ${error}` }, 401);
  }
};

export const authorize = async (c, next) => {
  const token = getCookie(c, "auth_token");

  c.set("userId", null);
  c.set("userRole", "VIEWER");

  if (!token) {
    return next();
  }

  try {
    const secret = c.env.JWT_SECRET;
    const payload = await verify(token, secret);
    c.set("userId", payload.sub);
    c.set("userRole", payload.role);
    return next();
  } catch (error) {
    console.war(`User only has view permissions: ${error}`);
    return next();
  }
};

const sendResetEmail = async (sender, receiver, resetLink, resendApiKey) => {
  const emailHtml = `
    <h1>Restablecer tu Contraseña</h1>
    <p>Haz clic en el siguiente enlace para restablecer tu contraseña:</p>
    <a href="${resetLink}">Restablecer Contraseña</a>
    <p>Este enlace expirará en 1 hora.</p>
    <p>Si no solicitaste esto, por favor ignora este correo.</p>
  `;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${resendApiKey}`,
      },
      body: JSON.stringify({
        from: sender,
        to: receiver,
        subject: "Restablecer Contraseña",
        html: emailHtml,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error({ message: "Error sending reset link:", errorData });
    }
  } catch (error) {
    console.error("Failed to send email:", error.errorData);
  }
};

app.get("/", authenticate, async (c) => {
  const userId = c.get("userId");
  try {
    const adapter = new PrismaD1(c.env.DB);
    const prisma = new PrismaClient({ adapter });
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        name: true,
        phone: true,
        role: true,
        clinic: true,
        petsOwned: true,
        petsVetted: true,
      },
    });
    if (!user) {
      console.error("User not found.");
      return c.json({ error: "User not found" }, 404);
    }
    return c.json({ user });
  } catch (error) {
    console.error("Failed to authenticate user:", error);
    return c.json({ error: "Unauthorized" }, 401);
  }
});

app.post("/signup", async (c) => {
  try {
    const adapter = new PrismaD1(c.env.DB);
    const prisma = new PrismaClient({ adapter });
    const { email, password, qrId } = await c.req.json();
    const hashedPassword = await hashPassword(password);
    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
      },
    });
    await linkTag(prisma, qrId, user.id);

    const payload = {
      sub: user.id,
      role: user.role,
      exp: Math.floor(Date.now() / 1000) + 60 * 60 * 24 * 7,
    };

    const secret = c.env.JWT_SECRET;
    const token = await sign(payload, secret);

    setCookie(c, "auth_token", token, {
      path: "/",
      httpOnly: true,
      secure: true,
      sameSite: "Strict",
      maxAge: 60 * 60 * 24 * 7,
    });

    return c.json({ message: "User created!", user });
  } catch (error) {
    console.error("Signup error:", error);
    return c.json({ error: "Signup failed" }, 500);
  }
});

app.post("/login", async (c) => {
  try {
    const adapter = new PrismaD1(c.env.DB);
    const prisma = new PrismaClient({ adapter });
    const { email, password, qrId } = await c.req.json();

    const user = await prisma.user.findUnique({
      where: { email: email },
      select: { id: true, role: true, password: true },
    });

    if (!user) {
      return c.json({ error: "Invalid credentials", status: 401 }, 401);
    }

    const isMatch = await verifyPassword(password, user.password);
    if (!isMatch) {
      return c.json({ error: "Invalid credentials" }, 401);
    }

    await linkTag(prisma, qrId, user.id);
    const payload = {
      sub: user.id,
      role: user.role,
      exp: Math.floor(Date.now() / 1000) + 60 * 60 * 24 * 7,
    };

    const secret = c.env.JWT_SECRET;
    const token = await sign(payload, secret);

    setCookie(c, "auth_token", token, {
      path: "/",
      httpOnly: true,
      secure: true,
      sameSite: "Strict",
      maxAge: 60 * 60 * 24 * 7,
    });

    return c.json({ message: "Logged in!" });
  } catch (error) {
    console.error("Login error:", error);
    return c.json({ error: "Login failed" }, 500);
  }
});

app.post("/logout", authenticate, (c) => {
  deleteCookie(c, "auth_token", {
    path: "/",
    httpOnly: true,
    secure: true,
    sameSite: "Strict",
  });
  return c.json({ message: "Logged out" });
});

app.put("/password", authenticate, async (c) => {
  try {
    const adapter = new PrismaD1(c.env.DB);
    const prisma = new PrismaClient({ adapter });
    const { oldPassword, newPassword } = await c.req.json();
    const userId = c.get("userId");
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { username: true, password: true },
    });

    const isMatch = await verifyPassword(oldPassword, user.password);
    if (!isMatch) {
      return c.json({ error: "Invalid credentials" }, 403);
    }

    const newHashedPassword = await hashPassword(newPassword);

    await prisma.user.update({
      where: { id: userId },
      data: { password: newHashedPassword },
    });

    return c.json({ message: "Password updated!" });
  } catch (error) {
    console.error("Password change error:", error);
    return c.json({ error: "Failed to update password" }, 500);
  }
});

app.post("/password-reset", async (c) => {
  try {
    const adapter = new PrismaD1(c.env.DB);
    const prisma = new PrismaClient({ adapter });
    const { email } = await c.req.json();
    const user = await prisma.user.findUnique({
      where: { email },
      select: { email: true },
    });

    if (user) {
      const token = crypto.randomUUID();

      await prisma.resetToken.create({
        data: {
          token: token,
          userId: user.id,
        },
      });

      const frontendUrl = c.env.FRONTEND_URL || "http://localhost:5173";
      const resetLink = `${frontendUrl}/reset-password-confirm?token=${token}`;

      await sendResetEmail(
        c.env.SENDER_EMAIL,
        email,
        resetLink,
        c.env.RESEND_API_KEY
      );
    }

    return c.json({ message: "Password reset request sent!" });
  } catch (error) {
    console.error("Password reset request error:", error);
    return c.json({ error: "Failed to process request" }, 500);
  }
});

app.post("/password-reset-confirm", async (c) => {
  try {
    const adapter = new PrismaD1(c.env.DB);
    const prisma = new PrismaClient({ adapter });
    const { token, newPassword } = await c.req.json();

    const userId = await prisma.resetToken.findUnique({
      where: { token },
      select: { userId: true },
    });

    if (!userId) {
      return c.json({ error: "Invalid or expired token" }, 401);
    }

    const newHashedPassword = await hashPassword(newPassword);

    await prisma.user.update({
      where: { id: userId.userId },
      data: { password: newHashedPassword },
    });

    await prisma.resetToken.delete({
      where: { token },
    });

    return c.json({ message: "Password reset successful!" });
  } catch (error) {
    console.error("Password reset confirmation error:", error);
    return c.json({ error: "Failed to reset password" }, 500);
  }
});

export default app;
