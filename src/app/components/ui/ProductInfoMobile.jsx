import React from "react";

export default function ProductInfoMobile({ info, idx }) {
  return (
    <div className="pl-4 md:hidden">
      <div className="flex items-center gap-4 bg-Orange-50 mb-3">
        <div className="bg-Orange-400 rounded-full py-1 flex items-center px-6 text-white">
          0{idx + 1}
        </div>
        <h3 className="text-Blue-950 font-bold ">{info.title}</h3>
      </div>
      <p className="text-gray-400 max-w-90 sm:max-w-full mb-10">
        {info.description}
      </p>
    </div>
  );
}
