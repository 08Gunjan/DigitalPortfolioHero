import { motion } from "framer-motion";
import { ArrowRight, MoveRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/abstract_organic_nature_texture,_deep_green_and_beige.png";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FDFCF8] text-[#1A1A1A] selection:bg-[#2D4F43] selection:text-white overflow-hidden font-sans">
      {/* Background texture overlay */}
      <div className="fixed inset-0 opacity-40 pointer-events-none z-0 mix-blend-multiply" 
           style={{
             backgroundImage: `url("https://grainy-gradients.vercel.app/noise.svg")`,
             filter: 'contrast(120%) brightness(100%)'
           }}
      ></div>
      
      {/* Gradient orb for subtle depth */}
      <div className="fixed top-[-20%] right-[-10%] w-[800px] h-[800px] bg-[#E8EEDE] rounded-full blur-[120px] opacity-60 z-0 pointer-events-none" />
      <div className="fixed bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-[#F0EBE0] rounded-full blur-[100px] opacity-60 z-0 pointer-events-none" />

      <main className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-24 min-h-screen flex flex-col justify-center py-20 lg:py-0">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-5xl"
        >
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[1.1] tracking-tight text-[#1A1A1A] mb-12">
            I explore the world through <span className="italic text-[#2D4F43]">stories</span>, <span className="italic text-[#2D4F43]">products</span>, and <span className="italic text-[#2D4F43]">people</span>.
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-8"
          >
            <p className="text-lg md:text-xl leading-relaxed text-[#4A4A4A] font-light">
              I’m Gunjan—a storyteller at heart, a curious product explorer, and someone who finds joy in every new digital experience. Whether it’s a fresh AI tool, a blooming community, or a clever product flow, I’m always learning, experimenting, and building.
            </p>
            <p className="text-lg md:text-xl leading-relaxed text-[#4A4A4A] font-light">
              I’m drawn to roles where creation meets connection—<span className="font-medium text-[#1A1A1A]">Product Management</span>, <span className="font-medium text-[#1A1A1A]">Developer Advocacy</span>, and <span className="font-medium text-[#1A1A1A]">Community Building</span>—because that’s where technology truly feels alive.
            </p>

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

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col justify-between h-full space-y-12"
          >
            <div className="relative pl-8 border-l border-[#D1D1C7]">
              <p className="text-[#5C5C52] italic font-serif text-lg leading-relaxed">
                "When I’m not diving into new products, you’ll find me grounding myself in nature, volunteering, or sharing my belief that education and health should be universal—no exceptions."
              </p>
            </div>

            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#E6E6E0] group shadow-lg">
               <motion.img 
                 initial={{ scale: 1.1 }}
                 animate={{ scale: 1 }}
                 transition={{ duration: 1.5, ease: "easeOut" }}
                 src={heroImage}
                 alt="Abstract organic nature texture"
                 className="object-cover w-full h-full opacity-90 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100"
               />
               <div className="absolute inset-0 bg-[#2D4F43] mix-blend-color opacity-20 group-hover:opacity-10 transition-opacity duration-500"></div>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-24 lg:absolute lg:bottom-12 lg:left-24 flex flex-wrap items-center gap-x-8 gap-y-2 text-sm tracking-widest uppercase text-[#8A8A80] font-medium"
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
