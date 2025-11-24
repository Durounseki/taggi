import { Hono } from "hono";
import { PrismaClient } from "@prisma/client";
import { PrismaD1 } from "@prisma/adapter-d1";

const app = new Hono();

app.get("/", async (c) => {
  try {
    const adapter = new PrismaD1(c.env.DB);
    const prisma = new PrismaClient({ adapter });
    const products = await prisma.product.findMany({
      include: {
        _count: {
          select: {
            tags: {
              where: {
                status: "UNCLAIMED",
                userId: null,
                orderId: null,
              },
            },
          },
        },
      },
      orderBy: {
        price: "asc",
      },
    });
    console.log(products);
    const productsInStock = products.map((product) => ({
      ...product,
      stock: product._count.tags,
      tags: undefined,
      _count: undefined,
    }));
    console.log(productsInStock);
    return c.json({ products: productsInStock });
  } catch (error) {
    console.error("Error fetching products:", error);
    return c.json({ error: "Failed to fetch products" }, 500);
  }
});

app.get("/:productId", async (c) => {
  try {
    const adapter = new PrismaD1(c.env.DB);
    const prisma = new PrismaClient({ adapter });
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
