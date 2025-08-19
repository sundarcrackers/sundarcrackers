import { SITENAME } from "@/constants/paths";
import Image from "next/image";
import React from "react";

export default function BusinessDetails() {
  return (
    <div className="mb-8">
      <div className="grid grid-cols-12 ">
        <div className="item1 col-span-3">
          {/* GSTIN and HSN CODE section */}
          <Image
            src="/assets/logo.png"
            alt={SITENAME}
            width={180}
            height={180}
            className="mx-auto md:mx-0 w-[150px] h-[150px]"
          />
        </div>
        <div className="item2 col-span-7 text-center ">
          {/* <h1 className="businesstitle text-[24px] font-bold text-red-600 mb-2">
            {SITENAME}
          </h1> */}
          <div className="flex justify-center ">
            <Image
              src="/assets/banner.png"
              alt="Sundar Crackers banner"
              width={1800}
              height={1800}
              className="w-[80%] h-auto "
            />
          </div>
          <p className="text-sm ">
            12/395/2, Sattur Rd, near SSSS Function mall, Rathna Puri nagar,
            Meenampatti, Sivakasi, Tamil Nadu 626189
          </p>
          {/* <p className="text-sm sm:text-base">Sivakasi. Virudhunagar.</p> */}
          <p className="text-xl font-bold mt-5">Contact:- +91 8531069487</p>
          {/* <p className="text-sm sm:text-base">Tamil Nadu</p> */}
        </div>
        <div className="item3 col-span-2">
          {/* <Image
            src="/assets/logo.jpg"
            alt={SITENAME}
            width={180}
            height={180}
            className="mx-auto md:mx-0 w-full h-auto"
          /> */}
        </div>
      </div>
    </div>
  );
}
