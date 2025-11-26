import { Hono } from "hono";
import { PrismaClient } from "@prisma/client";
import { PrismaD1 } from "@prisma/adapter-d1";
import { authorize } from "./auth";
import { sendOrderConfirmation } from "../utils/email";

const app = new Hono();

app.post("/", authorize, async (c) => {
  const adapter = new PrismaD1(c.env.DB);
  const prisma = new PrismaClient({ adapter });

  const userId = c.get("userId");
  const { items, paymentMethod, guestEmail, total, shippingDetails } =
    await c.req.json();

  if (!items || items.length === 0) {
    return c.json({ error: "Cart is empty" }, 400);
  }

  if (
    !shippingDetails ||
    !shippingDetails.address ||
    !shippingDetails.city ||
    !shippingDetails.zip ||
    !shippingDetails.phone
  ) {
    return c.json({ error: "Faltan datos de envío." }, 400);
  }

  let email = guestEmail;
  if (userId) {
    const user = await prisma.user.findUnique({ where: { id: userId } });
    email = user?.email;
  }

  const initialStatus = paymentMethod === "CARD" ? "PAID" : "PENDING";
  const expiresAt =
    initialStatus === "PENDING"
      ? new Date(Date.now() + 24 * 60 * 60 * 1000)
      : null;

  let order;
  try {
    order = await prisma.order.create({
      data: {
        total,
        placedById: userId || null,
        guestEmail: email,
        status: initialStatus,
        paymentMethod,
        expiresAt,
        shippingName: shippingDetails.name,
        shippingAddress: shippingDetails.address,
        shippingCity: shippingDetails.city,
        shippingState: shippingDetails.state,
        shippingZip: shippingDetails.zip,
        shippingPhone: shippingDetails.phone,
      },
    });
  } catch (e) {
    console.error("Failed to initiate order:", e);
    return c.json({ error: "Could not init order" }, 500);
  }

  try {
    const allocatedTags = [];

    for (const item of items) {
      const { product, quantity } = item;
      const orderType = item.orderType || "STANDARD";
      if (orderType === "STANDARD") {
        const availableTags = await prisma.tag.findMany({
          where: {
            productId: product.id,
            status: "UNCLAIMED",
            orderId: null,
          },
          take: quantity,
          select: { id: true, uniqueQrId: true },
        });
        if (availableTags.length < quantity) {
          throw new Error(
            `Stock insuficiente para "${product.name}". Solo quedan ${availableTags.length} disponibles. Por favor actualiza tu carrito.`
          );
        }
        const tagIds = availableTags.map((t) => t.id);
        const updateResult = await prisma.tag.updateMany({
          where: { id: { in: tagIds }, orderId: null },
          data: {
            orderId: order.id,
            userId: userId || null,
          },
        });
        if (updateResult.count !== quantity) {
          throw new Error(
            `Lo sentimos, alguien más compró "${product.name}" mientras finalizabas tu orden.`
          );
        }
        allocatedTags.push(
          ...availableTags.map((t) => ({
            uniqueQrId: t.uniqueQrId,
            productName: product.name,
            status: "UNCLAIMED",
          }))
        );
      } else if (orderType === "PREORDER") {
        const preorderPromises = [];
        for (let i = 0; i < quantity; i++) {
          const tempId = `PRE-${crypto.randomUUID().split("-")[0].toUpperCase()}`;
          preorderPromises.push(
            prisma.tag.create({
              data: {
                uniqueQrId: tempId,
                status: "PREORDER",
                productId: product.id,
                orderId: order.id,
                userId: userId || null,
              },
            })
          );
        }
        const createdTags = await Promise.all(preorderPromises);

        allocatedTags.push(
          ...createdTags.map((t) => ({
            uniqueQrId: t.uniqueQrId,
            productName: product.name,
            status: "PREORDER",
          }))
        );
      }
    }

    if (c.env.RESEND_API_KEY && c.env.SENDER_EMAIL && c.env.REPLY_TO) {
      c.executionCtx.waitUntil(
        sendOrderConfirmation(
          { ...order, guestEmail: email },
          allocatedTags,
          c.env.RESEND_API_KEY,
          c.env.SENDER_EMAIL,
          c.env.REPLY_TO
        )
      );
    }

    return c.json({
      orderId: order.id,
      status: order.status,
      purchasedTags: allocatedTags,
    });
  } catch (error) {
    console.error("Order processing failed:", error);

    if (order) {
      await prisma.order.delete({
        where: { id: order.id },
      });
    }

    return c.json(
      {
        error: error.message || "Failed to process order due to stock changes.",
      },
      409
    );
  }
});

export default app;
