"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";
import Image from "next/image";
import AvatarAli from "../assets/images/avatar-ali.png";
import AvatarAnisha from "../assets/images/avatar-anisha.png";
import AvatarRichard from "../assets/images/avatar-richard.png";
import AvatarShanai from "../assets/images/avatar-shanai.png";

import { FreeMode, Pagination } from "swiper/modules";
import GetStartedBtn from "./ui/GetStartedBtn";

export default function Testimonials() {
  const testimoials = [
    {
      pfp: AvatarAnisha,
      name: "Anisha Li",
      description:
        "“Manage has supercharged our team’s workflow. The ability to maintain visibility on larger milestones at all times keeps everyone motivated.”",
    },
    {
      pfp: AvatarAli,
      name: "Ali Bravo",
      description:
        "“We have been able to cancel so many other subscriptions since using Manage. There is no more cross-channel confusion and everyone is much more focused.”",
    },
    {
      pfp: AvatarRichard,
      name: "Anisha Li",
      description:
        "“Manage has supercharged our team’s workflow. The ability to maintain visibility on larger milestones at all times keeps everyone motivated.”",
    },
    {
      pfp: AvatarShanai,
      name: "Anisha Li",
      description:
        "“Manage has supercharged our team’s workflow. The ability to maintain visibility on larger milestones at all times keeps everyone motivated.”",
    },
  ];
  return (
    <section className="py-20">
      <div className="max-w-360 mx-auto">
        <h2 className="text-Blue-950 font-bold text-4xl sm:text-5xl mb-16 text-center">
          What they’ve said
        </h2>
      </div>
      <Swiper
        slidesPerView={1}
        spaceBetween={30}
        pagination={{
          clickable: true,
        }}
        breakpoints={{
          768: {
            slidesPerView: 1.9,
            pagination: false,
          },
          1024: {
            slidesPerView: 1.9,
            pagination: false,
          },
          1128: {
            slidesPerView: 2.9,
            pagination: false,
          },
        }}
        freeMode={true}
        loop={true}
        modules={[FreeMode, Pagination]}
        className="mb-6 md:mb-12"
      >
        {testimoials.map((testimoial, id) => (
          <SwiperSlide className="md:bg-gray-100 px-5 py-12" key={id}>
            <div className="bg-gray-100 py-12 md:py-0">
              <figure className="flex justify-center">
                <Image src={testimoial.pfp} className="w-20 h-20" alt="pfp" />
              </figure>
              <h2 className="text-center text-Blue-950 font-bold text-lg mt-8 mb-4">
                {testimoial.name}
              </h2>
              <p className="text-gray-500 text-center">
                {testimoial.description}
              </p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="flex justify-center">
        <GetStartedBtn />
      </div>
    </section>
  );
}
