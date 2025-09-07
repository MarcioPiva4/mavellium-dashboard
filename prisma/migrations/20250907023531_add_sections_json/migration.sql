-- CreateTable
CREATE TABLE "public"."FormDataTegPro" (
    "id" TEXT NOT NULL,
    "values" JSONB NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "FormDataTegPro_pkey" PRIMARY KEY ("id")
);
