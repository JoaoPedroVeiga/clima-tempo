/*
  Warnings:

  - You are about to drop the `User` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
DROP TABLE "public"."User";

-- CreateTable
CREATE TABLE "WeatherSearch" (
    "id" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "country" TEXT NOT NULL,
    "temperature" DOUBLE PRECISION NOT NULL,
    "condition" TEXT NOT NULL,
    "searchedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "userId" TEXT DEFAULT 'anonymous',

    CONSTRAINT "WeatherSearch_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "WeatherSearch_userId_searchedAt_idx" ON "WeatherSearch"("userId", "searchedAt");
