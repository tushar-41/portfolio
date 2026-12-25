-- AlterTable
ALTER TABLE "Blog" DROP COLUMN "maxLength",
ADD COLUMN "slug" TEXT,
ADD COLUMN "tags" TEXT[] DEFAULT ARRAY[]::TEXT[],
ADD COLUMN "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- Give any existing post a slug before requiring one
UPDATE "Blog" SET "slug" = 'post-' || "id";
ALTER TABLE "Blog" ALTER COLUMN "slug" SET NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Blog_slug_key" ON "Blog"("slug");
