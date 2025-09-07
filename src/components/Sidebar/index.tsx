"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, SwatchBook } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";

const menuItems = [
  { name: "Tegbe", icon: SwatchBook, href: "/tegbe" },
  { name: "TegPro", icon: SwatchBook, href: "/tegpro" },
];

export default function Sidebar() {
  // Inicia minimizada
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState<boolean | null>(null);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (!mobile) setIsOpen(false);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleSidebar = () => setIsOpen((prev) => !prev);
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);
  return (
    <>
      {/* Botão hambúrguer no mobile */}
      {isMobile && !isOpen && (
        <button
          onClick={toggleSidebar}
          className="fixed top-4 left-4 z-50 bg-gray-900 text-white p-3 rounded-xl shadow-md hover:bg-gray-800 transition">
          <Menu size={24} />
        </button>
      )}

      {/* Sidebar */}
      <AnimatePresence>
        {(isOpen || !isMobile) && (
          <motion.aside
            initial={{ x: isMobile ? -300 : 0, opacity: isMobile ? 0 : 1 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: isMobile ? -300 : 0, opacity: isMobile ? 0 : 1 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className={cn(
              "h-screen bg-gray-900 text-white shadow-lg flex flex-col justify-between z-40 transition-all",
              "fixed md:fixed",
              isOpen ? "w-64" : "w-20" // largura pequena quando minimizada
            )}>
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-800">
              <h1
                className={cn(
                  "text-xl font-bold transition-opacity duration-300 text-[#10d18a]",
                  !isOpen && "opacity-0 hidden"
                )}>
                Mavellium Dashboard
              </h1>
              {isMobile ? (
                <button
                  onClick={toggleSidebar}
                  className="p-2 rounded-lg hover:bg-gray-800 transition">
                  <X size={22} color="#10d18a" />
                </button>
              ) : (
                <button
                  onClick={toggleSidebar}
                  className="p-2 rounded-lg hover:bg-gray-800 transition">
                  <Menu size={22} color="#10d18a" />
                </button>
              )}
            </div>

            {/* Menu Links */}
            <nav className="flex-1 mt-4">
              {menuItems.map((item, index) => {
                const Icon = item.icon;
                return (
                  <a
                    key={index}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-gray-800 transition-all rounded-lg mx-2",
                      isOpen ? "justify-start" : "justify-center"
                    )}>
                    <Icon size={22} />
                    <span
                      className={cn(
                        "text-sm font-medium transition-opacity duration-300",
                        !isOpen && "opacity-0 hidden"
                      )}>
                      {item.name}
                    </span>
                  </a>
                );
              })}
            </nav>

            <div className="p-2 border-t border-gray-800 text-gray-500 text-xs flex justify-center items-center">
              <div className="w-10 h-10 relative flex-shrink-0">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={isOpen ? "logo-full" : "logo-mini"}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="absolute inset-0 flex justify-center items-center">
                    <Image
                      src={
                        isOpen
                          ? "/logo-minimalista.png"
                          : "/logo-minimalista.png"
                      }
                      alt="logo da Mavellium"
                      width={150}
                      height={150}
                      priority
                    />
                    {isOpen && year && (
                      <div className="text-gray-400 text-xs text-center p-2">
                        © {year} Mavellium.
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
