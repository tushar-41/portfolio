import React from "react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-black/10 dark:border-white/10 bg-white dark:bg-black">
      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Name */}
          <div className="text-black/60 dark:text-white/60 text-sm">
            <span className="font-medium text-black dark:text-white">
              Made with {"<3"} by Tushar
            </span>
          </div>

          {/* Copyright */}
          <div className="text-black/40 dark:text-white/40 text-sm">
            © {currentYear} All rights reserved
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
