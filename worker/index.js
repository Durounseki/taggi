import { Hono } from "hono";
import authRoutes from "./routes/auth";
import petRoutes from "./routes/pets.js";
import userRoutes from "./routes/users.js";
import imageRoutes from "./routes/images.js";
import productRoutes from "./routes/products.js";
import dbRoutes from "./utils/seed.js";
import tagRoutes from "./routes/tags.js";

const app = new Hono();

app.route("/api/auth", authRoutes);
app.route("/api/users", userRoutes);
app.route("/api/pets", petRoutes);
app.route("/api/images", imageRoutes);
app.route("/api/products", productRoutes);
app.route("/api/db", dbRoutes);
app.route("/api/tags", tagRoutes);

export default app;
