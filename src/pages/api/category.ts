import { PrismaClient } from "@prisma/client";
import { NextApiRequest, NextApiResponse } from "next";

interface ProductRequestBody {
  id?: number;
  category: string;
  order?: number;
}

const prisma = new PrismaClient();

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const { method } = req;

  switch (method) {
    case "GET":
      return handleGet(req, res);
    case "POST":
      return handlePost(req, res);
    case "PUT":
      return handlePut(req, res);
    case "DELETE":
      return handleDelete(req, res);
    default:
      res.setHeader("Allow", ["GET", "POST", "PUT", "DELETE"]);
      return res.status(405).end(`Method ${method} Not Allowed`);
  }
}

async function handleGet(req: NextApiRequest, res: NextApiResponse) {
  try {
    const data = await prisma.productcategory.findMany();
    return res.status(200).json({ data });
  } catch (err) {
    console.error("GET Error:", err);


    return res.status(500).json({
      message: "Unexpected error fetching products",
      error: err instanceof Error ? err.message : 'Unknown error'
    });
  }
}

async function handlePost(req: NextApiRequest, res: NextApiResponse) {
  try {
    const data: ProductRequestBody = req.body;

    // Validate input
    if (!data.category) {
      return res.status(400).json({
        message: "Category is required"
      });
    }

    const result = await prisma.productcategory.create({
      data: {
        category: data.category,
        order: data.order,
      },
    });

    return res.status(201).json({ data: result });
  } catch (err) {
    console.error("POST Error:", err);



    return res.status(400).json({
      message: "Error creating product category",
      error: err instanceof Error ? err.message : 'Unknown error'
    });
  }
}

async function handlePut(req: NextApiRequest, res: NextApiResponse) {
  try {
    const data: ProductRequestBody = req.body;

    // Validate input
    if (!data.id) {
      return res.status(400).json({
        message: "Product ID is required for update"
      });
    }

    const result = await prisma.productcategory.update({
      where: { id: data.id },
      data: {
        category: data.category,
        order: data.order,
      },
    });

    return res.status(200).json({
      message: "Product updated successfully",
      data: result
    });
  } catch (err) {
    console.error("PUT Error:", err);

    return res.status(400).json({
      message: "Error updating product category",
      error: err instanceof Error ? err.message : 'Unknown error'
    });
  }
}

async function handleDelete(req: NextApiRequest, res: NextApiResponse) {
  try {
    const data: ProductRequestBody = req.body;

    // Validate input
    if (!data.id) {
      return res.status(400).json({
        message: "Product ID is required for deletion"
      });
    }

    const result = await prisma.productcategory.delete({
      where: { id: data.id },
    });

    return res.status(200).json({
      message: "Product deleted successfully",
      data: result
    });
  } catch (err) {
    console.error("DELETE Error:", err);

    return res.status(400).json({
      message: "Error deleting product category",
      error: err instanceof Error ? err.message : 'Unknown error'
    });
  }
}