-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Tag" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "uniqueQrId" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'UNCLAIMED',
    "petId" TEXT,
    "orderId" TEXT,
    "userId" TEXT,
    "productId" TEXT,
    CONSTRAINT "Tag_petId_fkey" FOREIGN KEY ("petId") REFERENCES "Pet" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "Tag_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "Order" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "Tag_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "Tag_productId_fkey" FOREIGN KEY ("productId") REFERENCES "Product" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_Tag" ("id", "orderId", "petId", "status", "uniqueQrId") SELECT "id", "orderId", "petId", "status", "uniqueQrId" FROM "Tag";
DROP TABLE "Tag";
ALTER TABLE "new_Tag" RENAME TO "Tag";
CREATE UNIQUE INDEX "Tag_uniqueQrId_key" ON "Tag"("uniqueQrId");
CREATE UNIQUE INDEX "Tag_petId_key" ON "Tag"("petId");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
