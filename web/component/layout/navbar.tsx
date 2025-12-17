"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { useState } from "react";


export default function Navbar() {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);

    const links = [
        { name: "Market", href:"/"},
        { name: "How it work", href: "/howitwork"},
        { name: "Docs", href: "/Docs"}
    ]

    return <nav className="sticky top-0 z-50 bg-blue-700 backdrop-blur-md border-b border-neutral-200">
        <div className="mx-auto border-x border-neutral-200 flex items-center justify-between px-6 py-4 max-w-7xl">
        {/* Logo */}
        <Link
          href="/"
          className="text-xl font-semibold tracking-tight text-neutral-200 hover:text-neutral-700 transition"
        >
          <h2 className="text-lg flex items-center gap-2 font-semibold tracking-wide font-serif text-neutral-100">
            <div className="bg-neutral-100 size-6 rounded-full flex justify-center items-center">
              <div className=" size-3 bg-blue-700" />
            </div>
            PALM
          </h2>
        </Link>

        {/* Desktop nav */}
        <div className="hidden sm:flex gap-6 text-base font-medium">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={clsx(
                  "relative transition-colors duration-200",
                  isActive
                    ? "text-neutral-50"
                    : "text-neutral-200 hover:text-neutral-700"
                )}
              >
                {link.name}
                <span
                  className={clsx(
                    "absolute left-0 -bottom-1 h-[1.5px] bg-neutral-100 transition-all duration-300 ease-out",
                    isActive ? "w-full" : "w-0 group-hover:w-full hover:w-full"
                  )}
                />
              </Link>
            );
          })}
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="sm:hidden text-neutral-200 text-2xl"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle navigation"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>
    </nav>
}