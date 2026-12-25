import { Manrope } from "next/font/google";
import "./globals.css";
import Buddy from "@/components/Buddy";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Spotlight from "@/components/Spotlight";
import { ThemeScript } from "@/darkModeContext/DarkMode";

const manrope = Manrope({ subsets: ["latin"], weight: ["400", "600", "700"] });

export const metadata = {
  title: {
    default: "Tushar Kumar | Full-Stack Developer",
    template: "%s | Tushar Kumar",
  },
  description:
    "Portfolio of Tushar Kumar, a full-stack developer building real-time and AI-powered web apps with Next.js, Node.js and Convex.",
};

export default function RootLayout({ children }) {
  return (
    // ThemeScript adds the "dark" class before React loads, hence the suppression.
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body className={`${manrope.className} antialiased`}>
        <Navbar />
        {children}
        <Footer />
        <Buddy />
        <Spotlight />
      </body>
    </html>
  );
}
