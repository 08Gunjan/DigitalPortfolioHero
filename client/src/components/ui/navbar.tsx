import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { useState } from "react";

export function Navbar({ className }: { className?: string }) {
  const navItems = [
    { name: "About", link: "#about" },
    { name: "Experience", link: "#experience" },
    { name: "Projects", link: "#projects" },
    { name: "Contact", link: "#contact" },
  ];
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <motion.div
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "fixed top-0 inset-x-0 z-50 flex justify-center pt-6 pointer-events-none",
        className
      )}
    >
      <nav className="pointer-events-auto flex items-center gap-1 bg-[#FDFCF8]/80 backdrop-blur-md border border-[#1A1A1A]/5 shadow-sm rounded-full px-2 py-1.5">
        {navItems.map((item, index) => (
          <a
            key={item.name}
            href={item.link}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
            className="relative px-5 py-2 text-sm font-medium text-[#4A4A4A] hover:text-[#1A1A1A] transition-colors rounded-full"
          >
            <span className="relative z-10">{item.name}</span>
            {hoveredIndex === index && (
              <motion.div
                layoutId="navbar-hover"
                className="absolute inset-0 bg-[#E8EEDE] rounded-full"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
          </a>
        ))}
      </nav>
    </motion.div>
  );
}
