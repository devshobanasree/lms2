import React from "react";

const BoldHeading:React.FC<{text:string}>=({text})=>{
    return <>
    <h2 className="text-[#222222] font-[700] text-[35px] sm:text-[35px] leading-[41px] sm:leading-[42px] mb-2 mt-2">{text}</h2>   
    </>
}
export default BoldHeading;