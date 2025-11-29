import { motion } from "framer-motion";
import { 
  Mail, 
  Linkedin, 
  Github, 
  Twitter, 
  Instagram, 
  BookOpen,
  Briefcase,
  Heart
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { WavyBackground } from "@/components/ui/wavy-background";
import { SparklesCore } from "@/components/ui/sparkles";
import { RetroGrid } from "@/components/ui/retro-grid";
import { Navbar } from "@/components/ui/navbar";
import { SocialLinks } from "@/components/ui/social-links";
import profileImage from "@assets/IMG_8907_1764441023125.JPG";
import mealMoodImage from "@assets/Screenshot 2025-11-30 at 12.47.29 AM_1764443859741.png";
import resumeFile from "@assets/Gunjan_Resume_1764442278218.pdf";
import { useState } from "react";

export default function Home() {
  const [email, setEmail] = useState("");

  const socialLinks = [
    { 
      name: "LinkedIn", 
      icon: Linkedin,
      href: "https://www.linkedin.com/in/gunjan-0803/"
    },
    { 
      name: "GitHub", 
      icon: Github,
      href: "https://github.com/08Gunjan"
    },
    { 
      name: "X", 
      icon: Twitter,
      href: "https://x.com/boldproduct"
    },
    { 
      name: "Substack", 
      icon: BookOpen,
      href: "https://boldproductjourney.substack.com/"
    },
    { 
      name: "Instagram", 
      icon: Instagram,
      href: "https://www.instagram.com/boldproductjourney/"
    },
    { 
      name: "Email", 
      icon: Mail,
      href: "mailto:gunjanbajaj246@gmail.com"
    },
  ];

  const handleSubstackSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      window.open(
        `https://boldproductjourney.substack.com/?email=${encodeURIComponent(email)}`,
        "_blank"
      );
      setEmail("");
    }
  };

  const professionalExperience = [
    {
      role: "Founder at MealMood (stealth)",
      company: "MealMood",
      period: "Jul 2025 - Oct 2025",
      location: "Remote",
      description: "Know what to eat for how you feel. Get instant meal suggestions based on your mood. Find recipes to cook at home or nearby restaurants to order from. Build your personal mood-food journal.",
      link: "https://moodmeal-muse.lovable.app/app",
      achievements: [
        "Defined the problem statement, conducted user interviews, and translated insights into feature priorities and a clear product roadmap.",
        "Created PRDs, user flows, wireframes, and acceptance criteria to maintain aligned, structured development.",
        "Designed and implemented core features using Lovable + Supabase, ensuring seamless onboarding and authentication for users and enabling 50+ landing-page validators to confirm demand before scaling.",
        "Shipped a full-stack MVP solo, owning product discovery, UX, development, QA, and release cycles end-to-end, enabling 100+ early users to test the product in real usage conditions."
      ]
    },
    {
      role: "Cloud Support Associate",
      company: "Amazon Web Services (AWS)",
      period: "Dec 2023 - Nov 2024",
      location: "Bengaluru",
      achievements: [
        "Resolved 300+ high-impact customer issues across services like RDS, EC2, and S3, reducing average resolution time by 40–50%.",
        "Simulated complex production issues by replicating customer environments, increasing first-contact resolution rate by 8%.",
        "Enhanced customer onboarding by revising AWS RDS documentation, contributing to a 15% drop in escalations."
      ]
    },
    {
      role: "Software Engineer | Product Owner",
      company: "Paytm",
      period: "Jun 2022 - Mar 2023",
      location: "Noida",
      achievements: [
        "Built and optimised 10+ RESTful APIs for Insurance Agent Onboarding using Kotlin and Spring Boot, reducing backend response time by 35%.",
        "Designed and deployed microservices-based onboarding modules, enabling 10% faster feature delivery across teams.",
        "Tested and validated all API endpoints using Postman, cutting QA turnaround time by 20%.",
        "Resolved 15+ critical production issues, reducing average incident resolution time from 4 hours to 2.5 hours."
      ]
    },
    {
      role: "Software Development Engineer Intern",
      company: "Paytm",
      period: "Jan 2022 - Jun 2022",
      location: "Noida",
      achievement: [
        "Delivered a RESTful E-Library MVP in 8 weeks using Kotlin, SpringBoot, and MySQL.",
        "Increased test coverage from 50% to 80% using Mockk and SonarQube, reducing production bugs by 30%.",
        "Optimized legacy APIs, improving response time by 25% and shortening QA cycles by 20%."
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-[#FDFCF8] text-[#1A1A1A] selection:bg-[#2D4F43] selection:text-white overflow-hidden font-sans">
      
      {/* Navigation Bar */}
      <Navbar />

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
      <main className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-24 pb-24">
        
        {/* Image Section with Retro Grid Background */}
        <div className="relative w-full overflow-hidden py-24 flex justify-center">
          <RetroGrid className="absolute inset-0 z-0 opacity-60" />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full flex justify-center"
          >
            <div className="relative w-full max-w-md rounded-2xl overflow-hidden bg-[#E6E6E0] shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500 border-8 border-white">
               <img 
                 src={profileImage}
                 alt="Gunjan"
                 className="w-full h-auto object-cover block"
               />
            </div>
          </motion.div>
        </div>

        {/* About Section */}
        <div id="about" className="relative rounded-3xl overflow-hidden max-w-4xl mx-auto mb-32">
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

          <div className="relative z-10 p-4 lg:p-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-8 text-center"
            >
              <p className="text-lg md:text-xl leading-relaxed text-[#4A4A4A] font-light">
                I'm Gunjan—a storyteller at heart, a curious product explorer, and someone who finds joy in every new digital experience. Whether it's a fresh AI tool, a blooming community, or a clever product flow, I'm always learning, experimenting, and building.
              </p>
              <p className="text-lg md:text-xl leading-relaxed text-[#4A4A4A] font-light">
                I'm drawn to roles where creation meets connection—<span className="font-medium text-[#1A1A1A]">Product Management</span>, <span className="font-medium text-[#1A1A1A]">Developer Advocacy</span>, and <span className="font-medium text-[#1A1A1A]">Community Building</span>—because that's where technology truly feels alive.
              </p>

              <div className="relative inline-block mx-auto pl-6 border-l border-[#D1D1C7] my-8 text-left max-w-2xl">
                <p className="text-[#5C5C52] italic font-serif text-lg leading-relaxed">
                  "When I'm not diving into new products, you'll find me grounding myself in nature, volunteering, or sharing my belief that education and health should be universal—no exceptions."
                </p>
              </div>

              <div className="pt-8 flex flex-col sm:flex-row gap-4 justify-center">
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
          </div>
        </div>

        {/* Experience Section */}
        <section id="experience" className="max-w-5xl mx-auto py-16 mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl md:text-5xl text-[#1A1A1A] mb-4">Experience</h2>
            <p className="text-[#4A4A4A] text-lg font-light">My journey through professional roles and community impact</p>
          </motion.div>

          {/* Professional Experience */}
          <div className="mb-16">
            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 text-2xl md:text-3xl font-serif text-[#1A1A1A] mb-8"
            >
              <Briefcase className="w-8 h-8 text-[#2D4F43]" />
              Professional
            </motion.h3>

            <div className="space-y-6">
              {professionalExperience.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="border-l-4 border-[#2D4F43] pl-6 py-4 hover:bg-[#FDFCF8]/50 transition-colors rounded-r-xl"
                >
                  <div className="flex justify-between items-start gap-4 mb-2">
                    <div>
                      <h4 className="text-xl font-semibold text-[#1A1A1A]">{exp.role}</h4>
                      <p className="text-[#2D4F43] font-medium">{exp.company}</p>
                    </div>
                    <span className="text-sm text-[#8A8A80] whitespace-nowrap">{exp.period}</span>
                  </div>
                  <p className="text-sm text-[#8A8A80] mb-3">{exp.location}</p>
                  
                  {exp.description && (
                    <p className="text-[#4A4A4A] italic text-sm mb-4 bg-white/50 px-3 py-2 rounded-lg border-l-2 border-[#E8EEDE]">
                      {exp.description}
                    </p>
                  )}
                  
                  {exp.link && (
                    <a 
                      href={exp.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block text-sm font-medium text-[#2D4F43] hover:text-[#233E34] underline underline-offset-2 mb-4 transition-colors"
                    >
                      View Project →
                    </a>
                  )}
                  
                  {exp.company === "MealMood" && mealMoodImage && (
                    <div className="mb-4 rounded-lg overflow-hidden shadow-md">
                      <img 
                        src={mealMoodImage} 
                        alt="MealMood app screenshot"
                        className="w-full h-auto object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  )}
                  
                  <ul className="space-y-2">
                    {(exp.achievements || exp.achievement).map((achievement, i) => (
                      <li key={i} className="text-[#4A4A4A] flex gap-3 text-sm">
                        <span className="text-[#2D4F43] font-bold mt-1">•</span>
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Volunteering Section */}
          <div>
            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 text-2xl md:text-3xl font-serif text-[#1A1A1A] mb-8"
            >
              <Heart className="w-8 h-8 text-[#2D4F43]" />
              Volunteering
            </motion.h3>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="border-l-4 border-[#2D4F43] pl-6 py-4 bg-[#FDFCF8]/50 rounded-r-xl"
            >
              <p className="text-[#4A4A4A] text-center py-8">Volunteering experiences coming soon...</p>
            </motion.div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="max-w-4xl mx-auto text-center space-y-12 py-16 border-t border-[#1A1A1A]/5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h2 className="font-serif text-4xl md:text-5xl text-[#1A1A1A]">Let's Connect</h2>
            <p className="text-[#4A4A4A] text-lg font-light">
              Whether you want to chat about product, community building, or just say hello—I'd love to hear from you.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <SocialLinks socials={socialLinks} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="pt-8"
          >
            <div className="max-w-md mx-auto">
              <form onSubmit={handleSubstackSubscribe} className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 px-4 py-3 rounded-full border border-[#1A1A1A]/10 bg-white text-[#1A1A1A] placeholder-[#8A8A80] focus:outline-none focus:border-[#2D4F43] focus:ring-2 focus:ring-[#2D4F43]/10 transition-all"
                />
                <Button 
                  type="submit"
                  size="lg" 
                  className="bg-[#2D4F43] hover:bg-[#233E34] text-white rounded-full px-6 h-12 font-medium transition-all duration-300 hover:scale-105 cursor-pointer whitespace-nowrap"
                >
                  Subscribe
                </Button>
              </form>
              <p className="text-xs text-[#8A8A80] mt-2">Subscribe to get updates on product insights & bold ideas</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <a 
              href={resumeFile} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block"
            >
              <Button 
                size="lg" 
                className="bg-[#1A1A1A] hover:bg-[#000] text-white rounded-full px-8 h-14 text-base font-medium transition-all duration-300 hover:scale-105 flex items-center gap-2 cursor-pointer"
              >
                <Mail className="w-5 h-5" />
                View Resume
              </Button>
            </a>
          </motion.div>
        </section>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-24 flex flex-wrap justify-center items-center gap-x-8 gap-y-2 text-sm tracking-widest uppercase text-[#8A8A80] font-medium"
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
