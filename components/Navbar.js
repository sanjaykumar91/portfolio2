"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { FaMoon, FaSun } from "react-icons/fa";
import { useTheme } from "../app/ThemeContext";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Projects", path: "/projects" },
    { name: "Skills", path: "/skills" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100]
                    bg-black/40 dark:bg-black/40 backdrop-blur-2xl
                    border-b border-white/10 shadow-[0_0_20px_rgba(56,189,248,0.25)]">

      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">

        {/* LOGO BIGGER + PREMIUM */}
        <Link
          href="/"
          className="text-2xl font-extrabold tracking-wide 
                     bg-gradient-to-r from-cyan-300 to-cyan-500 
                     bg-clip-text text-transparent 
                     drop-shadow-[0_0_10px_rgba(56,189,248,0.7)]"
        >
          Sanjay.dev
        </Link>

        {/* DESKTOP MENU */}
        <ul className="hidden md:flex items-center gap-10 text-lg font-semibold">
          {navItems.map((item) => (
            <li key={item.path}>
              <Link
                href={item.path}
                className={`relative transition-all duration-300 
                  ${
                    pathname === item.path
                      ? "text-cyan-300"
                      : "text-gray-300 hover:text-white"
                  }
                `}
              >
                {item.name}

                {/* ACTIVE UNDERLINE PREMIUM */}
                {pathname === item.path && (
                  <span className="absolute left-0 -bottom-1 w-full h-[2px] bg-cyan-300 shadow-[0_0_10px_cyan] rounded-full"></span>
                )}
              </Link>
            </li>
          ))}
        </ul>

        {/* THEME BUTTON (BIGGER + MODERN) */}
        <button
          onClick={toggleTheme}
          className="text-3xl text-cyan-300 ml-6 hover:scale-110 transition-transform"
        >
          {theme === "dark" ? <FaMoon /> : <FaSun />}
        </button>

        {/* MOBILE TOGGLE */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white text-3xl ml-4"
        >
          ☰
        </button>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden bg-black/70 backdrop-blur-xl border-t border-white/10 px-6 pb-4">
          <ul className="flex flex-col gap-5 pt-4 text-xl font-semibold">
            {navItems.map((item) => (
              <li key={item.path}>
                <Link
                  href={item.path}
                  className={`block transition 
                    ${
                      pathname === item.path
                        ? "text-cyan-300"
                        : "text-gray-300 hover:text-white"
                    }
                  `}
                  onClick={() => setOpen(false)}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
