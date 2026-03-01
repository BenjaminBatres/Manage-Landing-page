"use client";
import React, { useState } from "react";
import Logo from "../assets/images/logo.svg";
import Image from "next/image";
import FacebookIcon from "../assets/images/icon-facebook.svg";
import YoutubeIcon from "../assets/images/icon-youtube.svg";
import TwitterIcon from "../assets/images/icon-twitter.svg";
import PinterestIcon from "../assets/images/icon-pinterest.svg";
import InstagramIcon from "../assets/images/icon-instagram.svg";
import Link from "next/link";
export default function Footer() {
  const [email, setEmail] = useState("");
  const socials = [
    FacebookIcon,
    YoutubeIcon,
    TwitterIcon,
    PinterestIcon,
    InstagramIcon,
  ];
  const links1 = [
    {
      name: "Home",
      path: "/",
    },
    {
      name: "Pricing",
      path: "#pricing",
    },
    {
      name: "Products",
      path: "#products",
    },
    {
      name: "About Us",
      path: "#about",
    },
  ];

  const links2 = [
    {
      name: "Careers",
      path: "#careers",
    },
    {
      name: "Community",
      path: "#community",
    },
    {
      name: "Privacy Policy",
      path: "#policy",
    },
  ];
  const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  const showError = () => {
    return !isValidEmail(email) && email.length > 0;
  };
  return (
    <footer className="bg-Blue-950 z-20 px-4">
      <div className="max-w-360 mx-auto">
        <div className="flex flex-col-reverse lg:flex-row items-center lg:items-stretch py-15">
          <div className="flex flex-col-reverse lg:flex-col justify-between items-center gap-8 lg:mr-35">
            <p className="xl:text-right text-gray-500 lg:hidden">
              Copyright 2020.All Rights Reserved
            </p>

            <Image src={Logo} alt="logo" className="bg-white" />
            <ul className="flex gap-5 lg:gap-2">
              {socials.map((social, id) => (
                <Image src={social} key={id} alt="" className="sm:w-10"></Image>
              ))}
            </ul>
          </div>
          <div className="flex gap-20 lg:gap-40 2xl:gap-60 large-screen:gap-80 lg:mr-20 xl:mr-40 2xl:mr-50 mb-8">
            <ul className="space-y-3">
              {links1.map((link, id) => (
                <li key={id}>
                  <Link href={link.path} className="text-Gray-50 hover:text-Orange-400">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="space-y-3">
              {links2.map((link, id) => (
                <li key={id}>
                  <Link href={link.path} className="text-Gray-50 hover:text-Orange-400">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col justify-between">
            <div className="space-x-2 mb-12">
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Update in your inbox..."
                className="py-3 px-4 bg-Gray-50 rounded-full outline-0  focus:border-Orange-400 focus:border-2 text-Orange-400 placeholder:text-gray-400"
              />
              <button className="py-3 px-6 bg-Orange-400 rounded-full text-Gray-50 active:translate-y-1 hover:opacity-50">
                Go
              </button>
              {showError() && (
                <p className="pl-4 text-red-500 text-xs italic mt-2">
                  Please insert a vaild email
                </p>
              )}
            </div>
            <p className="xl:text-right text-gray-500 hidden lg:block">
              Copyright 2020.All Rights Reserved
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
