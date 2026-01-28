"use client";
import { Github, Linkedin, Mail, Send, X } from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";

const Contact = () => {
  const [inputVal, setInputval] = useState("");

  return (
    <div className="h-[60vh] w-auto bg-black/30 border-1 border-white/30 mt-5 rounded-sm">
      {/* Input Box for the message */}
      <div className="p-2 h-auto w-auto flex-col justify-center items-center">
        <h3 className="text-[20px] font-normal dark:text-white text-black ml-3">
          Say Hello!
        </h3>
        <div className="flex items-center relative mt-3">
          <input
            className="bg-transparent outline-none text-sm border border-white/30 rounded-full px-4 w-[80%] h-10"
            placeholder="Write a message to connect"
            value={inputVal}
            onChange={(e) => setInputval(e.target.value)}
          />
          <Send
            className="absolute right-40 size-5 active:size-4 duration-300 transition-all active:text-white/30 hover:cursor-pointer"
            onClick={() => setInputval("")}
          />
        </div>
        {/* Email and socails */}
        <h3 className="text-[20px] font-normal dark:text-white text-black ml-3 py-2">
          Socials
        </h3>
        <div className="flex gap-5 ml-3">
          {socials.map((socail, _) => {
            const Icon = socail.icon;
            return (
              <Link key={socail.name} href={socail.slug}>
                <Icon size="25" />
              </Link>
            );
          })}
        </div>

        <div className="text-2xl bold text-black dark:text-white mt-2 tracking-tight pl-2">
          Leave a message
        </div>
      </div>
    </div>
  );
};

export default Contact;

const socials = [
  {
    name: "GitHub",
    icon: Github,
    slug: "https://github.com/tushar-41",
  },
  {
    name: "LinkedIn",
    icon: Linkedin,
    slug: "https://linkedin.com/in/tushar46",
  },
  {
    name: "Email",
    icon: Mail,
    slug: "mailto:tusharkmr4126@gmail.com",
  },
  {
    name: "X",
    icon: X,
    slug: "https://x.com/tushar__46",
  },
];
