-- Migration number: 0001 	 2025-11-20T15:50:15.553Z
-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "name" TEXT,
    "phone" TEXT,
    "role" TEXT NOT NULL DEFAULT 'OWNER',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "clinicId" TEXT,
    CONSTRAINT "User_clinicId_fkey" FOREIGN KEY ("clinicId") REFERENCES "Clinic" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "ResetToken" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "token" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "expiresAt" DATETIME NOT NULL,
    "userId" TEXT NOT NULL,
    CONSTRAINT "ResetToken_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Clinic" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "address" TEXT,
    "phone" TEXT
);

-- CreateTable
CREATE TABLE "Pet" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "photoKey" TEXT,
    "description" TEXT,
    "species" TEXT,
    "clinicName" TEXT,
    "breed" TEXT,
    "age" INTEGER,
    "gender" TEXT,
    "color" TEXT,
    "isLost" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "ownerId" TEXT NOT NULL,
    "vetId" TEXT,
    "clinicId" TEXT,
    CONSTRAINT "Pet_ownerId_fkey" FOREIGN KEY ("ownerId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "Pet_vetId_fkey" FOREIGN KEY ("vetId") REFERENCES "User" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "Pet_clinicId_fkey" FOREIGN KEY ("clinicId") REFERENCES "Clinic" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Document" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "fileName" TEXT NOT NULL,
    "fileKey" TEXT NOT NULL,
    "fileType" TEXT NOT NULL,
    "fileSize" INTEGER NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "petId" TEXT NOT NULL,
    CONSTRAINT "Document_petId_fkey" FOREIGN KEY ("petId") REFERENCES "Pet" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Tag" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "uniqueQrId" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'UNCLAIMED',
    "petId" TEXT,
    "orderId" TEXT,
    CONSTRAINT "Tag_petId_fkey" FOREIGN KEY ("petId") REFERENCES "Pet" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "Tag_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "Order" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Order" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "total" REAL,
    "placedById" TEXT NOT NULL,
    CONSTRAINT "Order_placedById_fkey" FOREIGN KEY ("placedById") REFERENCES "User" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Product" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "price" REAL NOT NULL,
    "imageKey" TEXT,
    "sku" TEXT NOT NULL,
    "isAvailable" BOOLEAN NOT NULL DEFAULT true
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "ResetToken_token_key" ON "ResetToken"("token");

-- CreateIndex
CREATE UNIQUE INDEX "Document_fileKey_key" ON "Document"("fileKey");

-- CreateIndex
CREATE UNIQUE INDEX "Tag_uniqueQrId_key" ON "Tag"("uniqueQrId");

-- CreateIndex
CREATE UNIQUE INDEX "Tag_petId_key" ON "Tag"("petId");

-- CreateIndex
CREATE UNIQUE INDEX "Product_sku_key" ON "Product"("sku");

-- Disable FKs to prevent immediate cascading effects
PRAGMA foreign_keys=OFF;

-- Create temporary backups of dependent tables
-- This ensures we don't lose data if the drop cascades or sets nulls
CREATE TABLE temp_tags AS SELECT * FROM "Tag";
CREATE TABLE temp_documents AS SELECT * FROM "Document";

-- Create the new Pet table without the clinicName column
CREATE TABLE "new_Pet" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "photoKey" TEXT,
    "description" TEXT,
    "species" TEXT,
    "breed" TEXT,
    "age" INTEGER,
    "gender" TEXT,
    "color" TEXT,
    "isLost" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "ownerId" TEXT NOT NULL,
    "vetId" TEXT,
    "clinicId" TEXT,
    CONSTRAINT "Pet_ownerId_fkey" FOREIGN KEY ("ownerId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "Pet_vetId_fkey" FOREIGN KEY ("vetId") REFERENCES "User" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "Pet_clinicId_fkey" FOREIGN KEY ("clinicId") REFERENCES "Clinic" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- Migrate data, excluding clinicName
INSERT INTO "new_Pet" (
    "id", "name", "photoKey", "description", "species", 
    "breed", "age", "gender", "color", "isLost", 
    "createdAt", "updatedAt", "ownerId", "vetId", "clinicId"
)
SELECT 
    "id", "name", "photoKey", "description", "species", 
    "breed", "age", "gender", "color", "isLost", 
    "createdAt", "updatedAt", "ownerId", "vetId", "clinicId"
FROM "Pet";

-- Swap tables
DROP TABLE "Pet";
ALTER TABLE "new_Pet" RENAME TO "Pet";

-- Create the new EmergencyContact table
CREATE TABLE "EmergencyContact" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "relation" TEXT,
    "petId" TEXT NOT NULL,
    CONSTRAINT "EmergencyContact_petId_fkey" FOREIGN KEY ("petId") REFERENCES "Pet" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- Restore relationships from backup
-- 1. Fix Tags where petId might have been set to NULL
UPDATE "Tag" 
SET "petId" = (SELECT "petId" FROM temp_tags WHERE temp_tags.id = "Tag".id)
WHERE "petId" IS NULL;

-- 2. Restore Documents if they were deleted by cascade
INSERT OR IGNORE INTO "Document" SELECT * FROM temp_documents;

-- Re-create indexes
CREATE INDEX "EmergencyContact_petId_idx" ON "EmergencyContact"("petId");
CREATE INDEX IF NOT EXISTS "Document_petId_idx" ON "Document"("petId");

-- Cleanup
DROP TABLE temp_tags;
DROP TABLE temp_documents;

-- Verification
PRAGMA foreign_key_check;
PRAGMA foreign_keys=ON;