import React from "react";
// import InvoiceGenerator from "@/pagemodeules/invoice";
import Header from "@/components/Header/Header";
import dynamic from "next/dynamic";
const InvoiceGenerator = dynamic(() => import("@/pagemodeules/invoice"), {
  ssr: false,
});

export default function InvoicePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header />
      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow p-6">
          {/* <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Invoice Dashboard
          </h2> */}
          {/* <p className="text-gray-600">
            Welcome to your invoice management system
          </p> */}
          <InvoiceGenerator />
          {/* Your invoice content goes here */}
        </div>
      </main>
    </div>
  );
}
