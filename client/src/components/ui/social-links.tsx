"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"

interface Social {
  name: string
  image: string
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
      className={cn("flex items-center justify-center gap-2 flex-wrap", className)}
      {...props}
    >
      {socials.map((social, index) => (
        <a
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          key={index}
          className={cn(
            "relative cursor-pointer px-3 py-2 transition-opacity duration-200",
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
          <div className="block text-2xl font-medium">{social.image}</div>
          <AnimatePresence>
            {hoveredSocial === social.name && (
              <motion.div
                className="absolute bottom-0 left-0 right-0 flex h-full w-full items-center justify-center"
              >
                <motion.div
                  key={social.name}
                  className="text-4xl"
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
                  {social.image}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </a>
      ))}
    </div>
  )
}
