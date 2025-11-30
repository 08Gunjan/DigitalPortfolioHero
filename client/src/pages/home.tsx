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
import { FlipCard } from "@/components/ui/flip-card";
// import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/ui/carousel";
import profileImage from "@assets/IMG_8907_1764441023125.JPG";
import mealMoodImage from "@assets/meal-mood-screenshot.png";
import volunteeringImage from "@assets/volunteering-children.png";
import heySuccessImage from "@assets/hey-success-whats-next.png";
import awsBackgroundImage from "@assets/aws-background.png";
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
        "Resolved 300+ customer cases, collaborating with cross-functional teams working on AWS services like RDS, IAM, EKS, and ECS, reducing issue resolution time by 40-50% and ensuring SLA compliance.",
        "Replicated customer environments in AWS Labs for accurate debugging and validation, enhancing solution delivery and customer satisfaction.",
        "Improved AWS RDS documentation, resulting in a 15% reduction in customer escalations and streamlining the onboarding process for new users.",
        "Developed automation scripts to optimise troubleshooting workflows, reducing manual effort by 20% and improving efficiency.",
        "Collaborated with engineering and business teams across various AWS services, refining cloud database solutions and customer support workflows, driving operational improvements.",
      ]
    },
    {
      role: "Software Engineer | Product Owner",
      company: "Paytm",
      period: "Jun 2022 - Mar 2023",
      location: "Noida",
      achievements: [
        "Built and optimised 10+ RESTful APIs for the Insurance Agent Onboarding platform using Kotlin and Spring Boot, reducing backend response time by 35% and supporting smoother data exchange between services.",
        "Designed and deployed microservices-based architecture for onboarding workflows, enabling modular development, independent scaling, and faster feature rollouts.",
        "Tested and validated all API endpoints using Postman, enabling early bug detection and cutting QA turnaround time by 20%.",
        "Resolved 15+ critical production issues, collaborating with product and QA teams to reduce average incident resolution time from 4 hours to 2.5 hours, improving service reliability.",
        "Integrated Kafka for asynchronous communication between microservices, increasing message throughput and system scalability under high-load scenarios.",
      ]
    },
    {
      role: "Software Development Engineer Intern",
      company: "Paytm",
      period: "Jan 2022 - Jun 2022",
      location: "Noida",
      achievement: [
        "Delivered a RESTful E-Library MVP in 8 weeks using Kotlin, Spring Boot, and MySQL, enabling book and author CRUD with filtering and pagination to improve content discoverability.",
        "Applied clean architecture principles and scalable controller-service design, reducing technical debt and enabling faster feature iterations.",
        "Increased test coverage in an existing codebase (Motor Proposal Service and OMS Insurance Starter) from 50% to 80% using Mockk and SonarQube, which reduced production bugs by 30%.",
        "Optimized legacy APIs, improving response time by ~25% through query refactoring and backend performance tuning.",
        "Automated API testing flows with Postman, decreasing QA cycles by 20% and improving confidence in regression releases Motor Paytm Insurance",
      ]
    }
  ];

  const volunteeringExperiences = [
    {
      role: "Volunteer – Operations, Events & Community Coordinator",
      company: "Indian Culture Hostel",
      period: "Oct 2025 - Nov 2025",
      location: "Rishikesh",
      achievements: [
        "Led the hostel operations independently for 5 days during the owner’s absence, ensuring smooth management and a positive experience for all residents.",
        "Bridged communication gaps for staff who didn’t speak English, coordinating daily tasks, schedules, and issue escalation with clarity.",
        "Organized engaging community events, including a henna workshop and multiple game nights, boosting resident interaction and creating a warm, inclusive atmosphere.",
        "Supported kitchen operations — from taking orders to occasionally preparing food — maintaining accuracy, hygiene, and timely service.",
        "Managed guest queries, check-ins, check-outs, and conflict resolution with professionalism and empathy.",
        "Oversaw facility upkeep and ensured all hostel rules and standards were followed.",
        "Demonstrated strong ownership, adaptability, and leadership across operations, community building, and hospitality.",
      ]
    },
    {
      role: "Volunteer – Education, Resources & Community Building",
      company: "Radha Krishna Gaushala",
      period: "Sep 2025 - Present",
      location: "",
      achievements: [
        "Completed the distribution of stationery, books, and learning essentials for 120 underprivileged children.",
        "Organised and delivered 100 school bags to ensure students had the resources required for daily learning.",
        "Built and executed social media awareness campaigns on Instagram, attracting donors and expanding the organisation’s supporter base.",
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
          className="md:flex md:flex-row md:items-center md:justify-center md:text-left md:space-x-8"
        >
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[1.1] tracking-tight text-[#1A1A1A] md:w-2/3">
            I explore the world through <span className="italic text-[#2D4F43]">stories</span>, <span className="italic text-[#2D4F43]">products</span>, and <span className="italic text-[#2D4F43]">people</span>.
          </h1>
          <div className="mt-8 md:mt-0 md:w-1/3 flex justify-center">
            <img 
              src={profileImage}
              alt="Hero Image"
              className="w-48 h-48 md:w-64 md:h-64 rounded-full object-cover shadow-lg"
            />
          </div>
        </motion.div>
      </WavyBackground>

      {/* Rest of the content - revealed on scroll */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-24 pb-24">
        
        {/* Image Section with Retro Grid Background */}
        {/* <div className="relative w-full overflow-hidden py-24 flex justify-center">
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
        </div> */}

        {/* About Section */}
        <div id="about" className="relative rounded-3xl overflow-hidden max-w-4xl mx-auto mb-32 scroll-mt-[80px]">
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

          <div className="relative z-10 p-4 lg:p-8 py-16">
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
                  onClick={() => {
                    document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Know My Journey
                </Button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Experience Section */}
        <section id="experience" className="max-w-5xl mx-auto py-16 mb-32 scroll-mt-[80px]">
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

              <div className="relative space-y-12 lg:space-y-16">
                <div className="absolute left-1/2 -translate-x-1/2 w-0.5 bg-[#E8EEDE] h-full hidden md:block"></div>

                {professionalExperience.map((exp, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="relative md:grid md:grid-cols-2 md:gap-8 items-center md:[&:nth-child(even)>div]:order-2"
                  >
                    {/* Timeline dot */}
                    <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[#2D4F43] z-10 hidden md:block"></div>

                    {/* Content on left/right */}
                    <div className="md:col-span-1 flex justify-center md:[&:nth-child(odd)]:justify-end md:[&:nth-child(even)]:justify-start">
                      <FlipCard
                        className="w-full max-w-sm h-[400px]"
                        front={
                          <div 
                            className="p-6 flex flex-col justify-between items-start text-left bg-white rounded-lg shadow-md border border-[#E8EEDE] h-full relative overflow-hidden"
                          >
                            <div className="relative z-10">
                              <h4 className="text-xl font-semibold text-[#1A1A1A] mb-1">{exp.role}</h4>
                              <p className="text-[#2D4F43] font-medium mb-1">{exp.company}</p>
                              <p className="text-sm text-[#8A8A80] mb-2">{exp.period}{exp.location && ` | ${exp.location}`}</p>
                              {exp.description && (
                                <p className="text-[#4A4A4A] italic text-sm mb-3 line-clamp-3">{exp.description}</p>
                              )}
                            </div>
                            {exp.link && (
                              <a 
                                href={exp.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block text-sm font-medium text-[#2D4F43] hover:text-[#233E34] underline underline-offset-2 mt-auto relative z-10 transition-colors"
                              >
                                View Project →
                              </a>
                            )}
                          </div>
                        }
                        back={
                          <div className="p-6 bg-white rounded-lg shadow-md border border-[#E8EEDE] text-left flex flex-col h-full">
                            <h4 className="text-xl font-semibold text-[#1A1A1A] mb-3">Key Contributions:</h4>
                            <ul className="space-y-2 text-sm text-[#4A4A4A] flex-grow overflow-y-auto pr-2">
                              {(exp.achievements || exp.achievement).map((achievement, i) => (
                                <li key={i} className="flex gap-3">
                                  <span className="text-[#2D4F43] font-bold mt-1">•</span>
                                  <span>{achievement}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        }
                      />
                    </div>

                    {/* Timeframe on right */}
                    <div className="md:col-span-1 flex justify-center md:[&:nth-child(odd)]:justify-start md:[&:nth-child(even)]:justify-end">
                      <span className="text-lg md:text-xl font-bold text-[#1A1A1A] mt-4 md:mt-0 md:w-32 text-center md:text-left">
                        {exp.period}
                      </span>
                    </div>

                  </motion.div>
                ))}
              </div>
            </div>

        </section>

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

          <div className="flex flex-col items-center space-y-8">
            {volunteeringExperiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="w-full flex justify-center"
              >
                <FlipCard
                  className="w-full max-w-sm h-[450px]"
                  front={
                    <div className="p-6 flex flex-col justify-between items-start text-left bg-white rounded-lg shadow-md border border-[#E8EEDE]">
                      <div>
                        <h4 className="text-xl font-semibold text-[#1A1A1A] mb-1">{exp.role}</h4>
                        <p className="text-[#2D4F43] font-medium mb-1">{exp.company}</p>
                        <p className="text-sm text-[#8A8A80] mb-2">{exp.period}{exp.location && ` | ${exp.location}`}</p>
                        {exp.image && (
                          <img
                            src={exp.image}
                            alt={exp.role}
                            className="w-full h-auto object-contain mt-3 rounded-lg"
                          />
                        )}
                      </div>
                    </div>
                  }
                  back={
                    <div className="p-6 bg-white rounded-lg shadow-md border border-[#E8EEDE] text-left flex flex-col h-full">
                      <h4 className="text-xl font-semibold text-[#1A1A1A] mb-3">Key Contributions:</h4>
                      <ul className="space-y-2 text-sm text-[#4A4A4A] flex-grow overflow-y-auto pr-2">
                        {exp.achievements.map((achievement, i) => (
                          <li key={i} className="flex gap-3">
                            <span className="text-[#2D4F43] font-bold mt-1">•</span>
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  }
                />
              </motion.div>
            ))}
          </div>
        </div>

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
