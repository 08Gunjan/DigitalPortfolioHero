import { motion } from "framer-motion";
import { ArrowRight, MoveRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WavyBackground } from "@/components/ui/wavy-background";
import { SparklesCore } from "@/components/ui/sparkles";
import profileImage from "@assets/IMG_8907_1764440377828.JPG";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FDFCF8] text-[#1A1A1A] selection:bg-[#2D4F43] selection:text-white overflow-hidden font-sans">
      
      {/* First Glimpse - Hero Section with Wavy Background */}
      <WavyBackground 
        className="max-w-4xl mx-auto px-6 text-center" 
        backgroundFill="#FDFCF8" 
        colors={["#2D4F43", "#8FBC8F", "#E8EEDE", "#2D4F43", "#556B2F"]}
        waveOpacity={0.3}
        speed="slow"
        blur={6}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[1.1] tracking-tight text-[#1A1A1A]">
            I explore the world through <span className="italic text-[#2D4F43]">stories</span>, <span className="italic text-[#2D4F43]">products</span>, and <span className="italic text-[#2D4F43]">people</span>.
          </h1>
        </motion.div>
      </WavyBackground>

      {/* Rest of the content - revealed on scroll */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-24 pb-24 pt-12">
        
        {/* Sparkles Background Container for the "Introduction" Section */}
        <div className="relative rounded-3xl overflow-hidden">
          {/* Sparkles Layer */}
          <div className="absolute inset-0 w-full h-full z-0 pointer-events-none">
            <SparklesCore
              id="tsparticles"
              background="transparent"
              minSize={0.6}
              maxSize={2.4}
              particleDensity={50}
              className="w-full h-full"
              particleColor="#2D4F43"
              speed={0.5}
            />
          </div>

          {/* Content Layer */}
          <div className="relative z-10 p-4 lg:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-7 space-y-8"
              >
                <p className="text-lg md:text-xl leading-relaxed text-[#4A4A4A] font-light">
                  I’m Gunjan—a storyteller at heart, a curious product explorer, and someone who finds joy in every new digital experience. Whether it’s a fresh AI tool, a blooming community, or a clever product flow, I’m always learning, experimenting, and building.
                </p>
                <p className="text-lg md:text-xl leading-relaxed text-[#4A4A4A] font-light">
                  I’m drawn to roles where creation meets connection—<span className="font-medium text-[#1A1A1A]">Product Management</span>, <span className="font-medium text-[#1A1A1A]">Developer Advocacy</span>, and <span className="font-medium text-[#1A1A1A]">Community Building</span>—because that’s where technology truly feels alive.
                </p>

                {/* Personal Essence moved here to be part of the text block */}
                <div className="relative pl-6 border-l border-[#D1D1C7] my-8">
                  <p className="text-[#5C5C52] italic font-serif text-lg leading-relaxed">
                    "When I’m not diving into new products, you’ll find me grounding myself in nature, volunteering, or sharing my belief that education and health should be universal—no exceptions."
                  </p>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row gap-4">
                  <Button 
                    size="lg" 
                    className="bg-[#2D4F43] hover:bg-[#233E34] text-white rounded-full px-8 h-14 text-base font-medium transition-all duration-300 hover:scale-105 cursor-pointer"
                  >
                    See What I Build
                  </Button>
                  <Button 
                    variant="outline" 
                    size="lg" 
                    className="border-[#1A1A1A] text-[#1A1A1A] hover:bg-[#F5F5F0] rounded-full px-8 h-14 text-base font-medium bg-transparent transition-all duration-300 cursor-pointer"
                  >
                    Know My Journey
                  </Button>
                </div>
              </motion.div>

              {/* Image Column - Vertical Box with Right Margin */}
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-5 h-full flex flex-col justify-start pr-8" 
              >
                <div className="relative w-full rounded-2xl overflow-hidden bg-[#E6E6E0] shadow-lg">
                   {/* Vertical box container for the image */}
                   <motion.img 
                     initial={{ scale: 1.05 }}
                     whileInView={{ scale: 1 }}
                     transition={{ duration: 1.2, ease: "easeOut" }}
                     src={profileImage}
                     alt="Gunjan"
                     className="w-full h-auto object-contain"
                   />
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-24 flex flex-wrap items-center gap-x-8 gap-y-2 text-sm tracking-widest uppercase text-[#8A8A80] font-medium"
        >
          <span>Curiosity drives me</span>
          <span className="hidden sm:block w-1.5 h-1.5 rounded-full bg-[#D1D1C7]"></span>
          <span>Impact guides me</span>
          <span className="hidden sm:block w-1.5 h-1.5 rounded-full bg-[#D1D1C7]"></span>
          <span>People inspire me</span>
        </motion.div>

      </main>
    </div>
  );
}
