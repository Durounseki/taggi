import { Hono } from "hono";

const app = new Hono();

app.get("/", async (c) => {
  try {
    console.log("Fetching products...");
    const prisma = c.get("prisma");
    const products = await prisma.product.findMany({
      orderBy: {
        price: "asc",
      },
    });
    console.log("Products fetched:", products);
    return c.json(products);
  } catch (error) {
    console.error("Error fetching products:", error);
    return c.json({ error: "Failed to fetch products" }, 500);
  }
});

app.get("/:productId", async (c) => {
  try {
    const prisma = c.get("prisma");
    const productId = c.req.param("productId");
    const product = await prisma.product.findUnique({
      where: { id: productId },
    });
    if (!product) {
      return c.json({ error: "Product not found" }, 404);
    }
    return c.json(product);
  } catch (error) {
    console.error("Error fetching product:", error);
    return c.json({ error: "Failed to fetch product" }, 500);
  }
});

export default app;
