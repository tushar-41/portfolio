import Contact from "@/components/Contact";
import React from "react";

export const metadata = {
  title: "Contact",
  description: "Get in touch with Tushar Kumar.",
};

const page = () => {
  return (
    <div className="flex items-center justify-center mt-5 min-h-screen max-w-xl mx-auto px-4 pt-20">
      <Contact />
    </div>
  );
};

export default page;
