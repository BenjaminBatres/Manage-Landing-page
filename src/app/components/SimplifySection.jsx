import React from "react";
import SimplifySectionDesktop from "../assets/images/bg-simplify-section-desktop.svg";
import SimplifySectionMobile from "../assets/images/bg-simplify-section-mobile.svg";
import Image from "next/image";
export default function SimplifySection() {
  return (
    <section className="pt-20 relative">
      <figure className="absolute -top-6 right-0 hidden xl:block z-10">
        <Image src={SimplifySectionDesktop} alt="" />
      </figure>
      <figure className="absolute   xl:hidden">
        <Image src={SimplifySectionMobile} alt="" />
      </figure>
      <div className="bg-Orange-400 py-20 px-4 relative">
        <div className="max-w-360 mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <h2 className="text-4xl md:text-5xl text-Gray-50 font-bold max-w-sm  md:max-w-xl text-center md:text-left">
            Simplify how your team works today.
          </h2>
          <button className="py-4 px-8 bg-Gray-50 rounded-full shadow-lg/40 shadow-Orange-400 font-semibold text-Orange-400 text-sm active:translate-y-1 hover:text-Orange-400/50 transition-colors duration-300 z-10">
            Get Started
          </button>
        </div>
      </div>
    </section>
  );
}
