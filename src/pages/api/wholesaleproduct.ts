/* eslint-disable @typescript-eslint/no-unused-vars */
// import { PrismaClient } from "@prisma/client";
import { PrismaClient } from '../../../prisma/app/generated/prisma/client'

import { NextApiRequest, NextApiResponse } from "next";
interface WholesaleProductRequestBody {
    id?: number;
    productname: string;
    productname_ta?: string;
    productPrice: string;
    productDiscountPrice: string;
    quantity: number;
    category: string;
    isactive: boolean;
    packagingType?: string;
    createDate?: string;
    productCount?: number;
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
        const data = await prisma.wholesaleProductList.findMany();
        return res.status(200).json({ data });
    } catch (err) {
        return res.status(500).json({ message: "Error fetching products" });
    }
}

async function handlePost(req: NextApiRequest, res: NextApiResponse) {
    try {
        const data: WholesaleProductRequestBody = req.body;

        const result = await prisma.wholesaleProductList.create({
            data: {
                productname: data.productname,
                productname_ta: data.productname_ta,
                productPrice: data.productPrice,
                productDiscountPrice: data.productDiscountPrice,
                quantity: data.quantity,
                category: data.category,
                packagingType: data.packagingType,
                productCount: data.productCount,
                isactive: data.isactive,
                createDate: data.createDate, // Adds the current date and time in ISO format
            },
        });

        return res.status(201).json({ data: result });
    } catch (err) {
        console.log("err", err)
        return res.status(500).json({ message: "Error creating product" });
    }
}

async function handlePut(req: NextApiRequest, res: NextApiResponse) {
    try {
        const data: WholesaleProductRequestBody = req.body;

        const result = await prisma.wholesaleProductList.update({
            where: { id: data.id },
            data: {
                productname: data.productname,
                productname_ta: data.productname_ta,
                productPrice: data.productPrice,
                productDiscountPrice: data.productDiscountPrice,
                quantity: data.quantity,
                category: data.category,
                isactive: data.isactive,
                packagingType: data.packagingType,
                productCount: data.productCount,
                createDate: data.createDate,
            },
        });

        return res
            .status(200)
            .json({ message: "Product updated successfully", data: result });
    } catch (err) {
        return res.status(500).json({ message: "Error updating product" });
    }
}

async function handleDelete(req: NextApiRequest, res: NextApiResponse) {
    try {
        const data: WholesaleProductRequestBody = req.body;

        const result = await prisma.wholesaleProductList.delete({
            where: { id: data.id },
        });

        return res
            .status(200)
            .json({ message: "Product deleted successfully", data: result });
    } catch (err) {
        return res.status(500).json({ message: "Error deleting product" });
    }
}
