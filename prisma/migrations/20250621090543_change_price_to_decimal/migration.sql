-- AlterTable
ALTER TABLE "WholesaleProductList" ALTER COLUMN "productPrice" SET DATA TYPE DECIMAL(65,30),
ALTER COLUMN "productDiscountPrice" DROP NOT NULL,
ALTER COLUMN "productDiscountPrice" SET DATA TYPE DECIMAL(65,30);
