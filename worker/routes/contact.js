import { Hono } from "hono";
import { sendContactEmail } from "../utils/email.js";

const app = new Hono();

app.post("/", async (c) => {
  try {
    const { name, email, message } = await c.req.json();

    if (!name || !email || !message) {
      return c.json({ error: "Todos los campos son obligatorios" }, 400);
    }

    const resendApiKey = c.env.RESEND_API_KEY;
    const senderEmail = c.env.SENDER_EMAIL;
    const supportEmail = c.env.SUPPORT_EMAIL;

    await sendContactEmail(
      name,
      email,
      message,
      resendApiKey,
      senderEmail,
      supportEmail
    );

    return c.json({ message: "Mensaje enviado correctamente" });
  } catch (error) {
    console.error("Contact form error:", error);
    return c.json({ error: "Error al enviar el mensaje" }, 500);
  }
});

export default app;
