import { Hono } from "hono";
import { PrismaClient } from "@prisma/client";
import { PrismaD1 } from "@prisma/adapter-d1";
import petRoutes from "./routes/pets.js";
import userRoutes from "./routes/users.js";
import imageRoutes from "./routes/images.js";
import productRoutes from "./routes/products.js";

const app = new Hono();

app.use("*", async (c, next) => {
  if (!c.get("prisma")) {
    const adapter = new PrismaD1(c.env.DB);
    const prisma = new PrismaClient({ adapter });
    c.set("prisma", prisma);
  }
  await next();
});

app.route("/api/users", userRoutes);
app.route("/api/pets", petRoutes);
app.route("/api/images", imageRoutes);
app.route("/api/products", productRoutes);

export default app;
