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

    console.log("[SEED] Cleaning old data...");
    await prisma.document.deleteMany();
    await prisma.tag.deleteMany();
    await prisma.order.deleteMany();
    await prisma.pet.deleteMany();
    await prisma.resetToken.deleteMany();
    await prisma.user.deleteMany();
    await prisma.clinic.deleteMany();
    await prisma.product.deleteMany();

    console.log("[SEED] Creating clinic...");
    const clinic = await prisma.clinic.create({
      data: {
        name: "Clínica Veterinaria Central",
        address: "Calle Falsa 123, Ciudad",
        phone: "555-1234",
      },
    });

    console.log("[SEED] Creating vet user...");
    const vetPassword = await hashPassword("vet123");
    const vet = await prisma.user.create({
      data: {
        email: "dr.smith@clinic.com",
        password: vetPassword,
        name: "Dr. Smith",
        role: "VET",
        clinicId: clinic.id,
      },
    });

    console.log("[SEED] Creating owner user...");
    const ownerPassword = await hashPassword("owner123");
    const owner = await prisma.user.create({
      data: {
        email: "owner@taggi.com",
        password: ownerPassword,
        name: "Dueño de Mascota",
        phone: "555-8888",
        role: "OWNER",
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
    console.log(`[SEED] Created ${productsToCreate.length} products.`);

    console.log("[SEED] Creating pet...");
    const pet = await prisma.pet.create({
      data: {
        name: "Fido",
        species: "Perro",
        breed: "Labrador",
        age: 3,
        description:
          "Fido es un perro muy amigable y bien portado. Le gusta salir a correr al parque y jugar con su pelota.",
        gender: "Macho",
        color: "Dorado",
        isLost: false,
        photoKey: "labrador.jpg",
        ownerId: owner.id,
        clinicId: clinic.id,
        vetId: vet.id,
      },
    });

    console.log("[SEED] Creating claimed tag...");
    await prisma.tag.create({
      data: {
        uniqueQrId: "CLAIMED-QR-123",
        status: "ACTIVE",
        petId: pet.id,
      },
    });

    console.log("[SEED] Creating unclaimed tag...");
    await prisma.tag.create({
      data: {
        uniqueQrId: "UNCLAIMED-QR-456",
        status: "UNCLAIMMED",
      },
    });

    console.log("[SEED] Seeding finished successfully.");
    return c.json({ message: "Database seeded successfully" });
  } catch (error) {
    console.error("Error during database seed:", error);
    return c.json({ error: "Database seed failed" }, 500);
  }
});

export default app;
