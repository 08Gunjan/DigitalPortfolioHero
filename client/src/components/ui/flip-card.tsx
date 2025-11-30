import React, { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface FlipCardProps {
  front: React.ReactNode;
  back: React.ReactNode;
  className?: string;
}

export const FlipCard: React.FC<FlipCardProps> = ({ front, back, className }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  return (
    <motion.div
      className={cn(
        "relative w-full h-full cursor-pointer rounded-lg",
        className
      )}
      onClick={handleFlip}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
    >
      <motion.div
        className="absolute inset-0 w-full h-full [transform-style:preserve-3d] [backface-visibility:hidden]"
        initial={{ rotateY: 0 }}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="absolute inset-0 w-full h-full rounded-lg shadow-lg flex items-center justify-center [backface-visibility:hidden]">
          {front}
        </div>
        <div className="absolute inset-0 w-full h-full rounded-lg shadow-lg flex items-center justify-center [transform:rotateY(180deg)] [backface-visibility:hidden] p-4 bg-[#FDFCF8] text-[#1A1A1A]">
          {back}
        </div>
      </motion.div>
    </motion.div>
  );
};
