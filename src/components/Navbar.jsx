"use client";
import React, { useEffect, useState } from "react";
import * as motion from "motion/react-client";
import { useDarkMode } from "@/darkModeContext/DarkMode";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useRouter } from "next/navigation";

const Navbar = () => {
  const { dark, toggleDarkMode } = useDarkMode();
  const router = useRouter();

  const [isMobile, setIsMobile] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // ✅ Detect screen size
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const navItems = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
    { name: "Projects", href: "/projects" },
    { name: "Blogs", href: "/blogs" },
  ];

  return (
    <motion.nav
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="fixed top-4 left-1/2 -translate-x-1/2 z-50
      w-[95%] max-w-4xl rounded-full border
      backdrop-blur-lg bg-white/70 dark:bg-black/60
      border-neutral-300 dark:border-white/30 px-4 py-2"
    >
      {/* Top bar */}
      <div className="flex items-center justify-between">
        <img
          src="/pic-portfolio.jpg"
          className="size-9 rounded-full"
          alt="profile"
        />

        {/* Desktop menu */}
        {!isMobile && (
          <div className="flex gap-6 text-sm">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => router.push(item.href)}
                className="text-black/60 hover:text-black
                dark:text-white/60 dark:hover:text-white transition"
              >
                {item.name}
              </button>
            ))}
          </div>
        )}

        {/* Right icons */}
        <div className="flex items-center gap-3">
          {dark ? (
            <Sun
              size={20}
              onClick={toggleDarkMode}
              className="cursor-pointer text-white/70 hover:text-white"
            />
          ) : (
            <Moon
              size={20}
              onClick={toggleDarkMode}
              className="cursor-pointer text-black/60 hover:text-black"
            />
          )}

          {/* Mobile hamburger */}
          {isMobile && (
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-1 rounded-md border dark:border-white/30"
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          )}
        </div>
      </div>

      {/* Mobile dropdown */}
      {isMobile && isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed inset-0 z-100 flex flex-col text-center min-h-screen opacity-80 gap-5 mt-14 dark:bg-black/90 bg-white/90 backdrop-blur-lg border border-none rounded-lg h-full w-full"
        >
          {navItems.map((item) => (
            <button
              key={item.name}
              onClick={() => {
                router.push(item.href);
                setIsMenuOpen(false);
              }}
              className="text-black/70 dark:text-white/70 hover:scale-105 transition text-xl dark:hover:text-white hover:text-black"
            >
              {item.name}
            </button>
          ))}
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
