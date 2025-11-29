"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"
import { LucideIcon } from "lucide-react"

interface Social {
  name: string
  icon: LucideIcon
  href: string
}

interface SocialLinksProps extends React.HTMLAttributes<HTMLDivElement> {
  socials: Social[]
}

export function SocialLinks({ socials, className, ...props }: SocialLinksProps) {
  const [hoveredSocial, setHoveredSocial] = React.useState<string | null>(null)
  const [rotation, setRotation] = React.useState<number>(0)

  return (
    <div
      className={cn("flex items-center justify-center gap-4 flex-wrap", className)}
      {...props}
    >
      {socials.map((social, index) => {
        const Icon = social.icon
        return (
          <a
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            key={index}
            className={cn(
              "relative cursor-pointer p-3 transition-opacity duration-200",
              hoveredSocial && hoveredSocial !== social.name
                ? "opacity-50"
                : "opacity-100"
            )}
            onMouseEnter={() => {
              setHoveredSocial(social.name)
              setRotation(Math.random() * 20 - 10)
            }}
            onMouseLeave={() => setHoveredSocial(null)}
          >
            <div className="relative">
              <Icon className="w-8 h-8 text-[#4A4A4A]" strokeWidth={1.5} />
            </div>
            <AnimatePresence>
              {hoveredSocial === social.name && (
                <motion.div
                  className="absolute bottom-0 left-0 right-0 flex h-full w-full items-center justify-center"
                >
                  <motion.div
                    key={social.name}
                    initial={{
                      y: -40,
                      rotate: rotation,
                      opacity: 0,
                      filter: "blur(2px)",
                    }}
                    animate={{ y: -50, opacity: 1, filter: "blur(0px)" }}
                    exit={{ y: -40, opacity: 0, filter: "blur(2px)" }}
                    transition={{ duration: 0.2 }}
                  >
                    <Icon className="w-12 h-12 text-[#2D4F43]" strokeWidth={1.5} />
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </a>
        )
      })}
    </div>
  )
}
