import React from "react";
import ProductInfo from "./ui/ProductInfo";
import Image from "next/image";
import TabletPattern from "../assets/images/bg-tablet-pattern.svg";
import ProductInfoMobile from "./ui/ProductInfoMobile";

export default function ProductSection() {
  const productInfo = [
    {
      title: "Track company-wide progress",
      description:
        "See how your day-to-day tasks fit into the wider vision. Go from tracking progress at the milestone level all the way done to the smallest of details. Never lose sight of the bigger picture again.",
    },
    {
      title: "Advanced built-in reports",
      description:
        "Set internal delivery estimates and track progress toward company goals. Our customisable dashboard helps you build out the reports you need to keep key stakeholders informed.",
    },
    {
      title: "Everything you need in one place",
      description:
        "Stop jumping from one service to another to communicate, store files, track tasks and share documents. Manage offers an all-in-one team productivity solution.",
    },
  ];
  return (
    <>
      <section className="pt-10 pb-12 md:py-20 px-4 relative">
        <div className="max-w-360 mx-auto">
          <div className="flex flex-col items-center md:items-baseline md:flex-row gap-10">
            <div className="flex-1/2 flex flex-col items-center md:items-baseline">
              <h2 className="text-Blue-950 font-bold text-4xl sm:text-5xl mb-8 text-center md:text-left">
                What’s different about Manage?
              </h2>
              <p className="text-gray-400 max-w-110 md:max-w-80 text-center md:text-left">
                Manage provides all the functionality your team needs, without
                the complexity. Our software is tailor-made for modern digital
                product teams.
              </p>
            </div>
            <div className="flex-1/2 hidden md:block">
              {productInfo.map((info, idx) => (
                <ProductInfo key={idx} info={info} idx={idx} />
              ))}
            </div>
          </div>
        </div>
        <div className="absolute -left-120 -bottom-130 -z-10">
          <Image
            src={TabletPattern}
            alt=""
            className="w-120 md:w-150 xl:w-200 2xl:w-220"
          />
        </div>
        <div className="absolute right-0 -top-120 -z-10 md:hidden">
          <Image
            src={TabletPattern}
            alt=""
            className="w-120 md:w-150 xl:w-200 2xl:w-220"
          />
        </div>
      </section>

      {productInfo.map((info, idx) => (
        <ProductInfoMobile key={idx} idx={idx} info={info} />
      ))}
    </>
  );
}
