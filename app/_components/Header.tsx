"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SignInButton, useUser } from "@clerk/nextjs";

const Header = () => {
  const {user} = useUser();

  const menuOptions = [
    {
      name: "Home",
      path: "/",
    },
    {
      name: "Explore",
      path: "/explore",
    },
    {
      name: "Pricing",
      path: "/pricing",
    },
    {
      name: "About us",
      path: "/about-us",
    },
    {
      name: "Contact us",
      path: "/contact-us",
    },
  ];
  return (
    <div className="flex justify-between items-center p-4">
      {/* Logo */}
      <div className="flex gap-2 items-center">
        <Image src={"/logo.svg"} alt="logo" height={30} width={30} />
        <h2 className="font-bold text-3xl">Avora</h2>
      </div>

      {/* Menu Options */}
      <div className="flex gap-10 items-center">
        {menuOptions.map((menu, index) => (
          <Link key={index} href={menu.path}>
            <h2 className="text-lg hover:scale-105 transition hover:text-primary">
              {menu.name}
            </h2>
          </Link>
        ))}
      </div>

      {/* Get started button */}
      {!user ? <SignInButton mode="modal">
        <Button className="bg-primary">Get Started</Button>
      </SignInButton> :
      <Link href={'/create-new-trip'}>
        <Button>Create New trip</Button>
      </Link>
}
    </div>
  );
};

export default Header;
