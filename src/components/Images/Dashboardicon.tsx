import React from "react";

interface DashboardiconProps {
  width: string;
  height: string;
  color: string;
}

const Dashboardicon: React.FC<DashboardiconProps> = ({
  width,
  height,
  color,
}) => {
  return (
    <>
      <svg viewBox="0 0 24 24" fill="none"  width={width}
        height={height} xmlns="http://www.w3.org/2000/svg">
        <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
        <g
          id="SVGRepo_tracerCarrier"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></g>
        <g id="SVGRepo_iconCarrier">
          
          <path
            d="M3 3h8v10H3V3zm2 2v6h4V5H5zm8-2h8v6h-8V3zm2 2v2h4V5h-4zm-2 6h8v10h-8V11zm2 2v6h4v-6h-4zM3 15h8v6H3v-6zm2 2v2h4v-2H5z"
            fill={color}
          ></path>
        </g>
      </svg>
    </>
  );
};
export default Dashboardicon;
