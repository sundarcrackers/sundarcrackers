import Header from "@/components/Header/Header";
import WhosaletproductList from "@/pagemodeules/create/whosaleproductadd";
import React from "react";

export default function WholesaleproductPage() {
  return (
    <div>
      <Header />
      <div className="max-w-[80%] mx-auto">
        <WhosaletproductList />
      </div>
    </div>
  );
}
