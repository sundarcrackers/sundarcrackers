-- CreateTable
CREATE TABLE "Productcategory" (
    "id" SERIAL NOT NULL,
    "category" TEXT NOT NULL,
    "order" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "Productcategory_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "WholesaleProductList" (
    "id" SERIAL NOT NULL,
    "productname" TEXT NOT NULL,
    "productname_ta" TEXT,
    "productPrice" INTEGER,
    "productDiscountPrice" INTEGER NOT NULL,
    "quantity" INTEGER NOT NULL,
    "category" TEXT NOT NULL,
    "packagingType" TEXT,
    "productCount" INTEGER,
    "createDate" TEXT,
    "isactive" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "WholesaleProductList_pkey" PRIMARY KEY ("id")
);
