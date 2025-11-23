import { hashPassword } from "../routes/auth/crypto.js";
import { Hono } from "hono";
import { PrismaClient } from "@prisma/client";
import { PrismaD1 } from "@prisma/adapter-d1";

const app = new Hono();

app.get("/seed", async (c) => {
  try {
    const adapter = new PrismaD1(c.env.DB);
    const prisma = new PrismaClient({ adapter });
    console.log("[SEED] Starting database seed...");

    // =========================================================================
    // 1. CLEANUP
    // =========================================================================
    console.log("[SEED] Cleaning old data...");
    await prisma.document.deleteMany();
    await prisma.emergencyContact.deleteMany();
    await prisma.tag.deleteMany();
    await prisma.pet.deleteMany();
    await prisma.order.deleteMany();
    await prisma.resetToken.deleteMany();
    await prisma.user.deleteMany();
    await prisma.clinic.deleteMany();
    await prisma.product.deleteMany();

    // =========================================================================
    // 2. SETUP BASE DATA (Clinic & Products)
    // =========================================================================
    console.log("[SEED] Creating clinic...");
    const clinic = await prisma.clinic.create({
      data: {
        name: "Clínica Veterinaria Central",
        address: "Calle Falsa 123, Ciudad",
        phone: "555-1234",
      },
    });

    console.log("[SEED] Creating products...");
    const productsToCreate = [
      {
        name: "Taggi - Ola Playera",
        description: "Para el perro que ama la arena y el sol.",
        price: 250.0,
        sku: "TAGGI-BEACH-01",
        isAvailable: true,
        imageKey: "taggi04.png",
      },
      {
        name: "Taggi - Cañón Montañoso",
        description: "Perfecto para el explorador de montañas.",
        price: 250.0,
        sku: "TAGGI-CANYON-01",
        isAvailable: true,
        imageKey: "taggi05.png",
      },
      {
        name: "Taggi - Bosque Profundo",
        description: "Aventuras entre los árboles.",
        price: 250.0,
        sku: "TAGGI-FOREST-01",
        isAvailable: true,
        imageKey: "taggi06.png",
      },
      {
        name: "Taggi - Sol del Desierto",
        description: "Un diseño vibrante para el rey del sol.",
        price: 250.0,
        sku: "TAGGI-DESERT-01",
        isAvailable: true,
        imageKey: "taggi07.png",
      },
    ];

    await prisma.product.createMany({
      data: productsToCreate,
    });

    const allProducts = await prisma.product.findMany();
    const beachTag = allProducts.find((p) => p.sku === "TAGGI-BEACH-01");
    const canyonTag = allProducts.find((p) => p.sku === "TAGGI-CANYON-01");
    const forestTag = allProducts.find((p) => p.sku === "TAGGI-FOREST-01");
    const desertTag = allProducts.find((p) => p.sku === "TAGGI-DESERT-01");

    console.log(`[SEED] Created ${allProducts.length} products.`);

    // =========================================================================
    // 3. USERS
    // =========================================================================
    console.log("[SEED] Creating users...");
    const vetPassword = await hashPassword("vet123");
    await prisma.user.create({
      data: {
        email: "dr.smith@clinic.com",
        password: vetPassword,
        name: "Dr. Smith",
        role: "VET",
        clinic: { connect: { id: clinic.id } },
      },
    });

    const ownerPassword = await hashPassword("owner123");
    const owner = await prisma.user.create({
      data: {
        email: "owner@taggi.com",
        password: ownerPassword,
        name: "Juan Pérez",
        phone: "555-8888",
        role: "OWNER",
      },
    });

    // =========================================================================
    // 4. SCENARIOS
    // =========================================================================

    // --- SCENARIO A: "Completed Profile" ---
    console.log("[SEED] Scenario A: Active Pet (Fido)...");
    const pet = await prisma.pet.create({
      data: {
        name: "Fido",
        species: "Perro",
        breed: "Labrador",
        age: 3,
        description: "Fido es muy amigable. Le gusta nadar.",
        gender: "Macho",
        color: "Dorado",
        isLost: false,
        photoKey: "labrador.jpg",
        owner: { connect: { id: owner.id } }, // Pet uses 'owner'
        clinic: { connect: { id: clinic.id } },
        emergencyContacts: {
          create: [
            { name: "Maria Pérez", phone: "555-9999", relation: "Esposa" },
          ],
        },
      },
    });

    await prisma.tag.create({
      data: {
        uniqueQrId: "CLAIMED-QR-123",
        status: "ACTIVE",
        pet: { connect: { id: pet.id } },
        // CHANGE HERE: 'owner' -> 'user'
        user: { connect: { id: owner.id } },
        product: { connect: { id: beachTag.id } },
      },
    });

    // --- SCENARIO B: "Owned but Pending" ---
    console.log("[SEED] Scenario B: Pending Tag (Owned by User)...");
    const userOrder = await prisma.order.create({
      data: {
        placedBy: { connect: { id: owner.id } },
        total: 250.0,
      },
    });

    await prisma.tag.create({
      data: {
        uniqueQrId: "PENDING-QR-456",
        status: "UNCLAIMED",
        // CHANGE HERE: 'owner' -> 'user'
        user: { connect: { id: owner.id } },
        order: { connect: { id: userOrder.id } },
        product: { connect: { id: desertTag.id } },
      },
    });

    // --- SCENARIO C: "Guest Gift" ---
    console.log("[SEED] Scenario C: Guest Order / Gift Tag...");
    const guestOrder = await prisma.order.create({
      data: {
        guestEmail: "guest_buyer@example.com",
        total: 250.0,
      },
    });

    await prisma.tag.create({
      data: {
        uniqueQrId: "NEW-QR-789",
        status: "UNCLAIMED",
        order: { connect: { id: guestOrder.id } },
        product: { connect: { id: forestTag.id } },
      },
    });

    console.log("[SEED] Seeding finished successfully.");
    return c.json({
      message: "Database seeded successfully",
      scenarios: [
        {
          label: "Active Profile",
          qr: "CLAIMED-QR-123",
          details: "Owner: owner@taggi.com, Pet: Fido, Product: Blue",
        },
        {
          label: "Pending Setup",
          qr: "PENDING-QR-456",
          details: "Owner: owner@taggi.com, No Pet, Product: Yellow",
        },
        {
          label: "Guest Gift (New Scan)",
          qr: "NEW-QR-789",
          details: "No Owner (Guest Order), No Pet, Product: Green",
        },
      ],
    });
  } catch (error) {
    console.error("Error during database seed:", error);
    return c.json(
      { error: "Database seed failed", details: error.message },
      500
    );
  }
});

app.post("/tags", async (c) => {
  try {
    const adapter = new PrismaD1(c.env.DB);
    const prisma = new PrismaClient({ adapter });

    const body = await c.req.json();
    const qrId = body.qrId;
    const sku = body.sku || "TAGGI-BEACH-01";

    if (!qrId) {
      return c.json({ error: "qrId is required" }, 400);
    }

    const product = await prisma.product.findUnique({
      where: { sku: sku },
    });

    if (!product) {
      return c.json({ error: "Product SKU not found. Seed DB first?" }, 404);
    }

    const newTag = await prisma.tag.create({
      data: {
        uniqueQrId: qrId,
        status: "UNCLAIMED",
        product: { connect: { id: product.id } },
      },
    });

    return c.json({ message: "Tag created", tag: newTag });
  } catch (error) {
    console.error("Error creating tag:", error);
    if (error.code === "P2002") {
      return c.json({ error: "This QR ID already exists" }, 409);
    }
    return c.json({ error: "Failed to create tag" }, 500);
  }
});

export default app;
