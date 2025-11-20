-- Migration number: 0002 	 2025-11-20T16:10:39.862Z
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