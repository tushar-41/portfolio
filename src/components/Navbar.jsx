"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Moon, Sun, X } from "lucide-react";
import { toggleDarkMode } from "@/darkModeContext/DarkMode";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
  { name: "Projects", href: "/projects" },
  { name: "Blogs", href: "/blogs" },
];

const Navbar = () => {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const links = navItems.map(({ name, href }) => {
    const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
    return (
      <Link
        key={href}
        href={href}
        aria-current={active ? "page" : undefined}
        onClick={() => setIsMenuOpen(false)}
        className={cn(
          "relative py-1 transition-colors hover:text-black dark:hover:text-white",
          "after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-current after:origin-left after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100",
          active ? "text-black dark:text-white after:scale-x-100" : "text-black/60 dark:text-white/60",
        )}
      >
        {name}
      </Link>
    );
  });

  return (
    <>
      <div className="scroll-progress fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-black dark:bg-white" />
      <nav className="rise fixed inset-x-0 top-4 z-50 mx-auto w-[95%] max-w-4xl">
        <div className="flex items-center justify-between rounded-full border border-neutral-300 dark:border-white/30 bg-white/70 dark:bg-black/60 backdrop-blur-lg px-4 py-2">
          <Link href="/" aria-label="Home">
            <Image
              src="/pic-portfolio.jpg"
              width={36}
              height={36}
              className="size-9 rounded-full object-cover"
              alt=""
            />
          </Link>

          <div className="hidden md:flex gap-6 text-sm">{links}</div>

          <div className="flex items-center gap-3 text-black/60 dark:text-white/70">
            <button
              type="button"
              aria-label="Toggle dark mode"
              onClick={(e) => {
                const box = e.currentTarget.getBoundingClientRect();
                toggleDarkMode(box.x + box.width / 2, box.y + box.height / 2);
              }}
              className="cursor-pointer p-1 hover:text-black dark:hover:text-white hover:rotate-12 transition"
            >
              <Sun size={20} className="hidden dark:block" />
              <Moon size={20} className="dark:hidden" />
            </button>
            <button
              type="button"
              aria-label="Menu"
              aria-expanded={isMenuOpen}
              onClick={() => setIsMenuOpen((open) => !open)}
              className="md:hidden p-1 rounded-md border dark:border-white/30"
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="rise md:hidden mt-2 flex flex-col items-center gap-4 rounded-3xl border border-neutral-300 dark:border-white/30 bg-white dark:bg-black py-6 text-xl">
            {links}
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;
