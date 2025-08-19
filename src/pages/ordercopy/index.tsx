import React from "react";
import dynamic from "next/dynamic";
const OrdersTable = dynamic(() => import("@/pagemodeules/order/OrderTable"), {
  ssr: false,
});

export default function index() {
  return (
    <div>
      <OrdersTable />
    </div>
  );
}
