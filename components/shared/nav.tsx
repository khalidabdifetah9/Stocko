"use client";

import React, { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

const links = [
  { label: "Home", href: "/" },
  { label: "Company", href: "/about" },
  { label: "Pricing", href: "/pricing" },
  { label: "How it works", href: "/#how-it-works" },
];

const slant = "[clip-path:polygon(0_0,100%_0,94%_100%,6%_100%)]";

const NavContent = () => {
  const path = usePathname();
  const route = useRouter();
  const [open, setOpen] = useState(false);

  return (
    <section className="relative">
      <div className="h-1.5 bg-accent mb-0.5" />

      <nav className="px-4 md:px-8 lg:px-15 flex w-full justify-between">
        <Link href={"/"} className="relative h-9 w-24 md:w-30">
          <Image
            src={"/stocko-logo.svg"}
            alt="Logo"
            fill
            className="object-contain"
          />
        </Link >

        <div
          className={`${slant} font-dmsans bg-accent w-28 md:w-96 lg:w-145 md:px-12 lg:px-20`}
        >
          <ul className="hidden md:flex text-[#0B1D0B] w-full h-full items-center justify-between">
            {links.map((link) => (
              <li key={link.label}>
                <Link
                  className={` opacity-50 ${path === link.href ? "underline opacity-100" : ""}`}
                  href={link.href}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <button
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            className="md:hidden w-full h-full text-sm text-[#0B1D0B]"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>

        <div>
          <button
            onClick={() => route.push("/contact-us")}
            className="px-3 md:px-5 h-9 font-dmsans text-sm md:text-[15px] text-forest bg-accent"
          >
            Contact Us
          </button>
        </div>
      </nav>

      {open && (
        <ul
          className={`${slant} md:hidden absolute top-full inset-x-4 z-10 bg-accent font-dmsans text-[#0B1D0B] py-6 flex flex-col items-center gap-4`}
        >
          {links.map((link) => (
            <li key={link.label}>
              <Link href={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

export default NavContent;
