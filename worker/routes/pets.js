import { Hono } from "hono";
import { authenticate, authorize } from "./auth";
import { PrismaClient } from "@prisma/client";
import { PrismaD1 } from "@prisma/adapter-d1";

const app = new Hono();

const checkOwnership = async (prisma, petId, userId) => {
  const pet = await prisma.pet.findUnique({
    where: { id: petId },
  });
  if (!pet) {
    return { error: "Pet not found", status: 404 };
  }
  if (pet.ownerId !== userId && pet.vetId !== userId) {
    return { error: "Forbidden", status: 403 };
  }
  return { pet };
};

app.get("/", authenticate, async (c) => {
  try {
    const adapter = new PrismaD1(c.env.DB);
    const prisma = new PrismaClient({ adapter });
    const userId = c.get("userId");

    const pets = await prisma.pet.findMany({
      where: {
        OR: [{ ownerId: userId }, { vetId: userId }],
      },
      select: {
        id: true,
        name: true,
        photoKey: true,
        description: true,
        species: true,
        breed: true,
        age: true,
        gender: true,
        color: true,
        isLost: true,
        // ownerId: true,
        // vetId: true,
        // clinicId: true,
        // vet: { select: { id: true, name: true, email: true, phone: true } },
        // clinic: {
        //   select: { id: true, name: true, address: true, phone: true },
        // },
        // documents: {
        //   select: {
        //     id: true,
        //     fileName: true,
        //     fileKey: true,
        //     fileType: true,
        //     fileSize: true,
        //     createdAt: true,
        //     petId: true,
        //   },
        // },
        // tag: {
        //   select: { id: true, uniqueQrId: true, status: true, petId: true },
        // },
      },
      orderBy: {
        createdAt: "desc",
      },
    });
    return c.json({ pets });
  } catch (error) {
    console.error("Error fetching pets:", error);
    return c.json({ error: "Failed to fetch pets" }, 500);
  }
});

app.get("/:petId", authorize, async (c) => {
  try {
    const adapter = new PrismaD1(c.env.DB);
    const prisma = new PrismaClient({ adapter });
    const petId = c.req.param("petId");
    const userId = c.get("userId");

    const pet = await prisma.pet.findUnique({
      where: { id: petId },
      include: {
        owner: { select: { phone: true } },
        vet: { select: { name: true, phone: true } },
        documents: {
          select: { id: true, fileName: true, fileType: true, fileSize: true },
        },
        tag: { select: { uniqueQrId: true } },
        emergencyContacts: true,
        clinic: { select: { name: true, address: true, phone: true } },
      },
    });
    if (!pet) {
      return c.json({ error: "Pet not found" }, 404);
    }

    const isOwner = pet.ownerId === userId;
    const isVet = pet.vetId === userId;

    if (isOwner || isVet) {
      return c.json({ pet });
    }
    const publicData = {
      name: pet.name,
      photoKey: pet.photo,
      description: pet.description,
      species: pet.species,
      breed: pet.breed,
      age: pet.age,
      gender: pet.gender,
      color: pet.color,
      isLost: pet.isLost,
      ownerContact: pet.isLost ? pet.owner.phone : null,
      ownerId: pet.owner.id,
      vetId: pet.vetId,
    };
    return c.json({ pet: publicData });
  } catch (error) {
    console.error("Error fetching pet:", error);
    return c.json({ error: "Failed to fetch pet" }, 500);
  }
});

app.post("/", authenticate, async (c) => {
  try {
    const adapter = new PrismaD1(c.env.DB);
    const prisma = new PrismaClient({ adapter });
    const userId = c.get("userId");
    const { tag, emergencyContacts, ...data } = await c.req.json();

    console.log(userId, data.ownerId);
    console.log(data);
    if (userId !== data.ownerId || data.vetId) {
      return c.json({ error: "No autorizado" }, 403);
    }
    const petData = {
      name: data.name,
      description: data.description,
      species: data.species,
      breed: data.breed,
      age: typeof data.age === "string" ? parseInt(data.age) : data.age,
      gender: data.gender,
      color: data.color,
      isLost: false,
      photoKey: data.photoKey || null,
      ownerId: data.ownerId,
      tag: tag?.uniqueQrId
        ? {
            connect: { uniqueQrId: tag.uniqueQrId },
          }
        : undefined,
      emergencyContacts:
        emergencyContacts && Array.isArray(emergencyContacts)
          ? {
              create: emergencyContacts.map((c) => ({
                name: c.name,
                phone: c.phone,
                relation: c.relation,
              })),
            }
          : undefined,
    };

    console.log("Registering new pet");

    const pet = await prisma.pet.create({
      data: petData,
    });

    if (pet && tag.uniqueQrId) {
      await prisma.tag.update({
        where: { uniqueQrId: tag.uniqueQrId },
        data: { status: "ACTIVE" },
      });
    }

    console.log(pet);

    return c.json({ pet });
  } catch (error) {
    console.error("Error creating pet:", error);
    return c.json({ error: "Failed to create pet" }, 500);
  }
});

app.patch("/:petId", authenticate, async (c) => {
  try {
    const adapter = new PrismaD1(c.env.DB);
    const prisma = new PrismaClient({ adapter });
    const petId = c.req.param("petId");
    const userId = c.get("userId");
    const { emergencyContacts, ...data } = await c.req.json();

    const { error, status } = await checkOwnership(prisma, petId, userId);
    if (error) {
      return c.json({ error }, status);
    }
    const dataToUpdate = {
      ...data,
    };

    if (emergencyContacts && Array.isArray(emergencyContacts)) {
      dataToUpdate.emergencyContacts = {
        deleteMany: {},
        create: emergencyContacts.map((contact) => ({
          name: contact.name,
          phone: contact.phone,
          relation: contact.relation || "",
        })),
      };
    }
    if (Object.keys(dataToUpdate).length === 0) {
      return c.json({ error: "No fields provided for update" }, 400);
    }
    const updatedPet = await prisma.pet.update({
      where: { id: petId },
      data: dataToUpdate,
      include: { emergencyContacts: true },
    });

    return c.json({ pet: updatedPet, message: "Pet updated" });
  } catch (error) {
    console.error("Error updating pet:", error);
    return c.json({ error: "Failed to update pet" }, 500);
  }
});

app.delete("/:petId", authenticate, async (c) => {
  try {
    const adapter = new PrismaD1(c.env.DB);
    const prisma = new PrismaClient({ adapter });
    const petId = c.req.param("petId");
    const userId = c.get("userId");

    const pet = await prisma.pet.findUnique({
      where: { id: petId },
    });

    if (!pet) {
      return c.json({ error: "Pet not found" }, 404);
    }
    if (pet.ownerId !== userId) {
      return c.json({ error: "Forbidden" }, 403);
    }
    await prisma.pet.delete({
      where: { id: petId },
    });
    return c.json({ message: "Pet deleted" });
  } catch (error) {
    console.error("Error deleting pet:", error);
    return c.json({ error: "Failed to delete pet" }, 500);
  }
});

app.get("/:petId/documents", authenticate, async (c) => {
  try {
    const adapter = new PrismaD1(c.env.DB);
    const prisma = new PrismaClient({ adapter });
    const petId = c.req.param("petId");
    const userId = c.get("userId");

    const { error, status } = await checkOwnership(prisma, petId, userId);
    if (error) {
      return c.json({ error }, status);
    }

    const documents = await prisma.document.findMany({
      where: { petId: petId },
      select: { id: true, fileName: true, fileType: true, fileSize: true },
    });

    return c.json({ documents });
  } catch (error) {
    console.error("Error fetching documents:", error);
    return c.json({ error: "Failed to fetch documents" }, 500);
  }
});

app.post("/:petId/documents", authenticate, async (c) => {
  try {
    const adapter = new PrismaD1(c.env.DB);
    const prisma = new PrismaClient({ adapter });
    const petId = c.req.param("petId");
    const userId = c.get("userId");
    const bucket = c.env.BUCKET;

    const { error, status } = await checkOwnership(prisma, petId, userId);
    if (error) {
      return c.json({ error }, status);
    }

    const formData = await c.req.formData();
    const file = formData.get("file");

    if (!file || typeof file.stream !== "function") {
      return c.json({ error: "No file provided" }, 400);
    }

    if (file.size > c.env.MAX_FILE_SIZE) {
      return c.json(
        { error: `File size exceeds the limit: ${c.env.MAX_FILE_SIZE} bytes` },
        413
      );
    }

    const fileKey = `users/${userId}/docs/${crypto.randomUUID()}-${file.name}`;

    await bucket.put(fileKey, file.stream(), {
      httpMetadata: {
        contentType: file.type,
      },
    });

    const document = await prisma.document.create({
      data: {
        fileName: file.name,
        fileType: file.type,
        fileSize: file.size,
        fileKey: fileKey,
        petId: petId,
      },
    });

    return c.json({ document });
  } catch (error) {
    console.error("Error creating document:", error);
    return c.json({ error: "Failed to create document" }, 500);
  }
});

app.get("/:petId/documents/:documentId", authenticate, async (c) => {
  try {
    const adapter = new PrismaD1(c.env.DB);
    const prisma = new PrismaClient({ adapter });
    const bucket = c.env.BUCKET;
    const userId = c.get("userId");
    const { petId, documentId } = c.req.param();

    const { error, status } = await checkOwnership(prisma, petId, userId);
    if (error) {
      return c.json({ error }, status);
    }

    const document = await prisma.document.findUnique({
      where: { id: documentId, petId: petId },
      select: {
        fileKey: true,
      },
    });

    if (!document) {
      return c.json({ error: "Document not found" }, 404);
    }

    const file = await bucket.get(document.fileKey);
    if (!file) {
      return c.json({ error: "File not found" }, 404);
    }
    const headers = new Headers();
    headers.set(
      "Content-Type",
      file.httpMetadata?.contentType || "application/octet-stream"
    );
    headers.set(
      "Content-Disposition",
      `attachment; filename="${document.fileName}"`
    );
    return new Response(file.body, { headers });
  } catch (error) {
    console.error("Error fetching document:", error);
    return c.json({ error: "Failed to fetch document" }, 500);
  }
});

app.delete("/:petId/documents/:documentId", authenticate, async (c) => {
  try {
    const adapter = new PrismaD1(c.env.DB);
    const prisma = new PrismaClient({ adapter });
    const bucket = c.env.BUCKET;
    const userId = c.get("userId");
    const { petId, documentId } = c.req.param();

    const { error, status } = await checkOwnership(prisma, petId, userId);
    if (error) {
      return c.json({ error }, status);
    }

    const document = await prisma.document.findUnique({
      where: { id: documentId, petId: petId },
      select: { fileKey: true },
    });
    if (!document) return c.json({ error: "Document not found" }, 404);

    await bucket.delete(document.fileKey);
    await prisma.document.delete({
      where: { id: documentId },
    });

    return c.json({ message: "Document deleted" });
  } catch (error) {
    console.error("Error deleting document:", error);
    return c.json({ error: "Failed to delete document" }, 500);
  }
});

export default app;
