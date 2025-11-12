import { Hono } from "hono";
import { authenticate } from "./auth";
import { deleteCookie } from "hono/cookie";
import { PrismaClient } from "@prisma/client";
import { PrismaD1 } from "@prisma/adapter-d1";

const app = new Hono();

app.use("*", authenticate);

app.get("/", async (c) => {
  const role = c.get("userRole");
  if (role !== "ADMIN") {
    return c.json({ error: "Forbidden" }, 403);
  }
  try {
    const adapter = new PrismaD1(c.env.DB);
    const prisma = new PrismaClient({ adapter });
    const users = await prisma.user.findMany({
      select: { id: true, email: true, role: true },
    });
    return c.json({ users });
  } catch (error) {
    console.error("Error fetching users:", error);
    return c.json({ error: "Failed to fetch users" }, 500);
  }
});

app.get("/me", async (c) => {
  try {
    const adapter = new PrismaD1(c.env.DB);
    const prisma = new PrismaClient({ adapter });
    const userId = c.req.param("userId");
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, email: true, role: true },
    });
    if (!user) {
      return c.json({ error: "User not found" }, 404);
    }
    return c.json({ user });
  } catch (error) {
    console.error("Error fetching user:", error);
    return c.json({ error: "Failed to fetch user" }, 500);
  }
});

app.put("/me", async (c) => {
  try {
    const adapter = new PrismaD1(c.env.DB);
    const prisma = new PrismaClient({ adapter });
    const userId = c.req.param("userId");
    const data = await c.req.json();
    const user = await prisma.user.update({
      where: { id: userId },
      data: { email: data.email, username: data.username },
    });
    return c.json({ user });
  } catch (error) {
    console.error("Error updating user:", error);
    return c.json({ error: "Failed to update user" }, 500);
  }
});

app.delete("/me", async (c) => {
  try {
    const adapter = new PrismaD1(c.env.DB);
    const prisma = new PrismaClient({ adapter });
    const userId = c.req.param("userId");
    await prisma.user.delete({
      where: { id: userId },
    });
    deleteCookie(c, "auth_token", {
      path: "/",
      httpOnly: true,
      secure: true,
      sameSite: "Strict",
    });
    return c.json({ message: "User deleted" });
  } catch (error) {
    console.error("Error deleting user:", error);
    return c.json({ error: "Failed to delete user" }, 500);
  }
});

export default app;
