import Navbar from "@/components/Navbar";
import "./globals.css";
import DarkModeProvider from "@/darkModeContext/DarkMode";
import { Manrope } from "next/font/google";
import Footer from "@/components/Footer";
import { Toaster } from "sonner";

const manrope = Manrope({ subsets: ["latin"], weight: ["400", "600", "700"] });

export const metadata = {
  title: "Portfolio",
  description: "Let's discuss idea",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${manrope.className} antialiased`}>
        <DarkModeProvider>
          <Toaster position="top-right" richColors />
          <Navbar />
          {children}
          <Footer />
        </DarkModeProvider>
      </body>
    </html>
  );
}
