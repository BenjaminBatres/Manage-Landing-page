import React from "react";
import Intro from "../assets/images/illustration-intro.svg";
import TabletPattern from "../assets/images/bg-tablet-pattern.svg";
import Image from "next/image";
import GetStartedBtn from "./ui/GetStartedBtn";

export default function Landing() {
  return (
    <section className="mb-20 md:py-20 px-4">
      <div className="max-w-360 mx-auto">
        <div className="flex flex-col-reverse items-center md:flex-row">
          <div className="flex-1/2 pt-10 flex flex-col items-center md:items-baseline">
            <h2 className="text-4xl sm:text-5xl xl:text-6xl text-Blue-950 max-w-lg font-bold mb-2 sm:mb-8 text-center md:text-left">
              Bring everyone together to build better products.
            </h2>
            <p className="text-gray-400 max-w-95 sm:max-w-80   mb-6 sm:mb-10 text-center md:text-left">
              Manage makes it simple for software teams to plan day-to-day tasks
              while keeping the larger team goals in view.
            </p>
            <GetStartedBtn />
          </div>
          <div className="flex-1/2">
            <Image src={Intro} alt="intro" />
          </div>
        </div>
      </div>
      <div className="absolute right-0 top-0 2xl:-top-40 -z-10">
        <Image
          src={TabletPattern}
          alt=""
          className="w-150 xl:w-200 2xl:w-220"
        />
      </div>
    </section>
  );
}
