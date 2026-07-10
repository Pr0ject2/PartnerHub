-- CreateTable
CREATE TABLE "AffiliateProgram" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "description" TEXT,
    "websiteUrl" TEXT,
    "affiliateUrl" TEXT,
    "commissionDetails" TEXT,
    "minPayout" REAL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "Category" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "description" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "Country" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "code" TEXT,
    "description" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "TrafficSource" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "description" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "PaymentModel" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "description" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "Review" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "title" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "summary" TEXT,
    "content" TEXT NOT NULL,
    "rating" INTEGER,
    "isPublished" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "publishedAt" DATETIME,
    "affiliateProgramId" INTEGER NOT NULL,
    CONSTRAINT "Review_affiliateProgramId_fkey" FOREIGN KEY ("affiliateProgramId") REFERENCES "AffiliateProgram" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "_AffiliateProgramToCategory" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,
    CONSTRAINT "_AffiliateProgramToCategory_A_fkey" FOREIGN KEY ("A") REFERENCES "AffiliateProgram" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "_AffiliateProgramToCategory_B_fkey" FOREIGN KEY ("B") REFERENCES "Category" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "_AffiliateProgramToCountry" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,
    CONSTRAINT "_AffiliateProgramToCountry_A_fkey" FOREIGN KEY ("A") REFERENCES "AffiliateProgram" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "_AffiliateProgramToCountry_B_fkey" FOREIGN KEY ("B") REFERENCES "Country" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "_AffiliateProgramToTrafficSource" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,
    CONSTRAINT "_AffiliateProgramToTrafficSource_A_fkey" FOREIGN KEY ("A") REFERENCES "AffiliateProgram" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "_AffiliateProgramToTrafficSource_B_fkey" FOREIGN KEY ("B") REFERENCES "TrafficSource" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "_AffiliateProgramToPaymentModel" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,
    CONSTRAINT "_AffiliateProgramToPaymentModel_A_fkey" FOREIGN KEY ("A") REFERENCES "AffiliateProgram" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "_AffiliateProgramToPaymentModel_B_fkey" FOREIGN KEY ("B") REFERENCES "PaymentModel" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "AffiliateProgram_slug_key" ON "AffiliateProgram"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Category_slug_key" ON "Category"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Country_slug_key" ON "Country"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Country_code_key" ON "Country"("code");

-- CreateIndex
CREATE UNIQUE INDEX "TrafficSource_slug_key" ON "TrafficSource"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "PaymentModel_slug_key" ON "PaymentModel"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Review_slug_key" ON "Review"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "_AffiliateProgramToCategory_AB_unique" ON "_AffiliateProgramToCategory"("A", "B");

-- CreateIndex
CREATE INDEX "_AffiliateProgramToCategory_B_index" ON "_AffiliateProgramToCategory"("B");

-- CreateIndex
CREATE UNIQUE INDEX "_AffiliateProgramToCountry_AB_unique" ON "_AffiliateProgramToCountry"("A", "B");

-- CreateIndex
CREATE INDEX "_AffiliateProgramToCountry_B_index" ON "_AffiliateProgramToCountry"("B");

-- CreateIndex
CREATE UNIQUE INDEX "_AffiliateProgramToTrafficSource_AB_unique" ON "_AffiliateProgramToTrafficSource"("A", "B");

-- CreateIndex
CREATE INDEX "_AffiliateProgramToTrafficSource_B_index" ON "_AffiliateProgramToTrafficSource"("B");

-- CreateIndex
CREATE UNIQUE INDEX "_AffiliateProgramToPaymentModel_AB_unique" ON "_AffiliateProgramToPaymentModel"("A", "B");

-- CreateIndex
CREATE INDEX "_AffiliateProgramToPaymentModel_B_index" ON "_AffiliateProgramToPaymentModel"("B");
