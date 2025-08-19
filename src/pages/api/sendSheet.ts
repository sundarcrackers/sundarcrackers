/* eslint-disable @typescript-eslint/no-explicit-any */
import { APPSCRIPT } from "@/constants/paths";

// Define proper types for the request and response
interface Order {
    id?: string;
    name: string;
    address: string;
    city: string;
    mobileNumber: string;
    whatsappNumber?: string;
    packageCharge: number;
    discount: number;
    totalPrice: number;
    orderList: any[];
    orderStatus?: string;
    representative?: string;
}

interface AppScriptResponse {
    status: "success" | "error";
    message?: string;
    orders?: Order[];
    orderId?: string;
}

export default async function handler(
    req: {
        method: string;
        body: Order | { id: string; orderStatus?: string };
    },
    res: {
        status: (code: number) => {
            json: (data: AppScriptResponse | { error: string }) => void;
        };
    }
) {
    try {
        switch (req.method) {
            case "GET":
                try {
                    const response = await fetch(APPSCRIPT, {
                        method: "GET",
                    });

                    if (!response.ok) {
                        throw new Error(`HTTP error! Status: ${response.status}`);
                    }

                    const data = await response.json();
                    return res.status(200).json(data);
                } catch (error) {
                    console.error("GET request failed:", error);
                    return res.status(500).json({ error: "Failed to fetch data from Google Apps Script" });
                }

            case "POST":
                try {
                    const response = await fetch(APPSCRIPT, {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify(req.body),
                    });

                    if (!response.ok) {
                        throw new Error(`HTTP error! Status: ${response.status}`);
                    }

                    const data = await response.json();
                    console.log("data", data)
                    return res.status(201).json(data); // Using 201 Created for successful creation
                } catch (error) {
                    console.error("POST request failed:", error);
                    return res.status(500).json({ error: "Failed to send data to Google Apps Script" });
                }

            case "PUT":
                try {
                    // Validate that ID exists in the request body
                    if (!req.body || !('id' in req.body)) {
                        return res.status(400).json({ error: "Missing order ID in request body" });
                    }

                    const response = await fetch(APPSCRIPT, {
                        method: "PUT",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify(req.body),
                    });

                    if (!response.ok) {
                        throw new Error(`HTTP error! Status: ${response.status}`);
                    }

                    const data = await response.json();
                    return res.status(200).json(data);
                } catch (error) {
                    console.error("PUT request failed:", error);
                    return res.status(500).json({ error: "Failed to update data in Google Apps Script" });
                }

            case "DELETE":
                try {
                    // Validate that ID exists in the request body
                    if (!req.body || !('id' in req.body)) {
                        return res.status(400).json({ error: "Missing order ID in request body" });
                    }

                    const response = await fetch(APPSCRIPT, {
                        method: "DELETE",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify(req.body),
                    });

                    if (!response.ok) {
                        throw new Error(`HTTP error! Status: ${response.status}`);
                    }

                    const data = await response.json();
                    return res.status(200).json(data);
                } catch (error) {
                    console.error("DELETE request failed:", error);
                    return res.status(500).json({ error: "Failed to delete data in Google Apps Script" });
                }

            default:
                return res.status(405).json({ error: "Method Not Allowed" });
        }
    } catch (error) {
        console.error("API handler error:", error);
        return res.status(500).json({ error: "Internal server error" });
    }
}