import { Hono } from "hono";
import { PrismaClient } from "@prisma/client";
import { PrismaD1 } from "@prisma/adapter-d1";

const app = new Hono();

app.get("/:qrId", async (c) => {
  console.log("fetching tag");
  const qrId = c.req.param("qrId");

  try {
    const adapter = new PrismaD1(c.env.DB);
    const prisma = new PrismaClient({ adapter });

    const tag = await prisma.tag.findUnique({
      where: { uniqueQrId: qrId },
      select: {
        id: true,
        petId: true,
        status: true,
      },
    });

    console.log(tag);

    if (!tag) {
      return c.json({ status: "NOT_FOUND" }, 404);
    }

    if (tag.petId) {
      return c.json({
        status: tag.status,
        petId: tag.petId,
      });
    }

    return c.json({ status: "UNCLAIMED" });
  } catch (error) {
    console.error("Error fetching QR tag:", error);
    return c.json({ error: "Internal Server Error" }, 500);
  }
});

export default app;
