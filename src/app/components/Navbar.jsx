"use client";
import React, { useEffect, useState } from "react";
import Logo from "../assets/images/logo.svg";
import Image from "next/image";
import Link from "next/link";
import GetStartedBtn from "./ui/GetStartedBtn";
import HambugerIcon from "../assets/images/icon-hamburger.svg";
import CloseIcon from "../assets/images/icon-close.svg";
import Menu from "./ui/Menu";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const links = [
    {
      name: "Pricing",
      path: "#pricing",
    },
    {
      name: "Product",
      path: "#product",
    },
    {
      name: "About Us",
      path: "#about",
    },
    {
      name: "Careers",
      path: "#careers",
    },
    {
      name: "Community",
      path: "#community",
    },
  ];
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isMenuOpen]);
  return (
    <>
      <nav className="flex justify-between items-center h-40 max-w-360 mx-auto px-4 2xl:px-0">
        <Link href={"/"}>
          <Image src={Logo} alt="logo" />
        </Link>
        <ul className="hidden md:flex gap-8">
          {links.map((link, id) => (
            <li key={id}>
              <Link href={link.path} className="text-Blue-950 font-semibold">
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
        <div className="hidden tablet:block">
          <GetStartedBtn />
        </div>
        <button
          className={"md:hidden "}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? (
            <Image src={CloseIcon} alt="menu" />
          ) : (
            <Image src={HambugerIcon} alt="menu" />
          )}
        </button>
      </nav>
      <Menu
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
        links={links}
      />
    </>
  );
}
