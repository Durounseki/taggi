import { Hono } from "hono";
import authRoutes from "./routes/auth";
import petRoutes from "./routes/pets.js";
import userRoutes from "./routes/users.js";
import imageRoutes from "./routes/images.js";
import productRoutes from "./routes/products.js";
import dbRoutes from "./utils/seed.js";
import tagRoutes from "./routes/tags.js";
import orderRoutes from "./routes/orders.js";
import contactRoutes from "./routes/contact.js";

const app = new Hono();

app.route("/api/auth", authRoutes);
app.route("/api/users", userRoutes);
app.route("/api/pets", petRoutes);
app.route("/api/images", imageRoutes);
app.route("/api/products", productRoutes);
app.route("/api/db", dbRoutes);
app.route("/api/tags", tagRoutes);
app.route("/api/orders", orderRoutes);
app.route("/api/contact", contactRoutes);

export default app;
