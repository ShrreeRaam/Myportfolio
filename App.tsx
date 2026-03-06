import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { ArrowDown, Mail, Phone } from 'lucide-react';
import Navbar from './components/Navbar';
import CustomCursor from './components/CustomCursor';
import { PROJECTS, SERVICES } from './constants';

const App: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();

  // For horizontal scroll section
  const horizontalRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: horizontalProgress } = useScroll({
    target: horizontalRef,
    offset: ["start end", "end start"]
  });
  const x = useTransform(horizontalProgress, [0.3, 0.7], ["0%", "-60%"]);

  const textReveal = {
    initial: { y: "110%" },
    animate: { y: 0 },
    transition: { duration: 1.4, ease: [0.16, 1, 0.3, 1] }
  };

  return (
    <div ref={containerRef} className="relative w-full bg-[#080808]">
      <CustomCursor />
      <Navbar />

      {/* Hero Section */}
      <section className="min-h-screen flex flex-col justify-end pt-64 pb-48 px-10 md:px-24 relative overflow-hidden">
        <div className="z-10 relative">
          <div className="mask-text overflow-hidden mb-12">
            <motion.h1 
              initial="initial"
              animate="animate"
              variants={textReveal}
              className="text-[10vw] font-black leading-[1.05] tracking-[-0.01em] uppercase"
            >
              SHRREE <br /> RAAM
            </motion.h1>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-end gap-16">
            <div className="mask-text overflow-hidden">
              <motion.div 
                initial="initial"
                animate="animate"
                variants={{...textReveal, animate: { ...textReveal.animate, transition: { ...textReveal.transition, delay: 0.3 }}}}
                className="text-lg md:text-xl font-bold tracking-tight text-white/40 uppercase"
              >
                DIGITAL ARCHITECT <br />
                DEVELOPER × EDITOR
              </motion.div>
            </div>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 1.5 }}
              className="text-[9px] uppercase tracking-[0.5em] text-white/20 max-w-xs text-right leading-loose font-medium"
            >
              Building interactive systems <br /> and cinematic narratives.
            </motion.p>
          </div>
        </div>
        
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-12 left-10 text-white/20"
        >
          <ArrowDown size={18} />
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen py-80 px-10 md:px-24 flex flex-col justify-center border-t border-white/5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24">
          <div className="lg:col-span-7">
            <motion.h2 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2 }}
              className="text-4xl md:text-6xl font-bold leading-[1.1]"
            >
              A creative founder <br />
              <span className="text-white/20">focused on technical rigor</span> <br />
              and visual sensitivity.
            </motion.h2>
          </div>
          <div className="lg:col-span-5 flex flex-col justify-end">
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 1 }}
              className="text-lg text-white/40 font-light leading-relaxed mb-12"
            >
              I build high-performance interactive systems with architectural precision. My background in cinematic video editing allows me to blend pacing, rhythm, and technology into cohesive digital stories.
            </motion.p>
            <div className="w-full h-[1px] bg-white/10 mb-8" />
            <div className="flex justify-between text-[10px] uppercase tracking-[0.4em] font-bold text-white/20">
              <span>Performance</span>
              <span>Narrative</span>
              <span>Precision</span>
            </div>
          </div>
        </div>
      </section>

      {/* Works Section (Horizontal Scroll) */}
      <section id="works" ref={horizontalRef} className="h-[300vh] relative border-t border-white/5">
        <div className="sticky top-0 h-screen w-full flex items-center overflow-hidden">
          <motion.div style={{ x }} className="flex gap-20 pl-24 pr-80">
            <div className="flex-shrink-0 w-[40vw] flex flex-col justify-center">
              <h3 className="text-[12vw] font-black leading-none text-white/5 tracking-tighter">PORTFOLIO</h3>
              <p className="text-[10px] uppercase tracking-[1em] text-white/20 mt-8">Selected works 2024</p>
            </div>
            
            {PROJECTS.map((project, idx) => (
              <div key={project.id} className="flex-shrink-0 w-[80vw] md:w-[60vw] group relative">
                <div className="relative overflow-hidden aspect-[16/9] bg-white/5 interactive-image">
                  <motion.img 
                    src={project.image} 
                    alt={project.title} 
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000"
                  />
                  <div className="absolute top-10 left-10">
                    <span className="text-4xl italic font-black text-white/10">0{idx + 1}</span>
                  </div>
                  <div className="absolute bottom-10 right-10 flex flex-col items-end opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <a href={project.link} target="_blank" className="text-[10px] uppercase tracking-[0.5em] font-bold border-b border-white pb-2 interactive-link">View Project</a>
                  </div>
                </div>
                <div className="mt-8 flex justify-between items-start">
                  <div>
                    <h4 className="text-3xl font-bold mb-2">{project.title}</h4>
                    <p className="text-xs uppercase tracking-[0.2em] text-white/30">{project.tags.join(' / ')}</p>
                  </div>
                  <p className="max-w-[300px] text-xs leading-relaxed text-white/20">{project.description}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-80 px-10 md:px-24 bg-[#080808] border-y border-white/5">
        <div className="max-w-4xl">
          <h2 className="text-[10px] uppercase tracking-[1em] text-white/20 mb-20">Expertise</h2>
          <div className="space-y-16">
            {SERVICES.map((s, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="group flex flex-col md:flex-row md:items-end justify-between border-b border-white/5 pb-16 interactive-link"
              >
                <h3 className="text-4xl md:text-7xl font-bold group-hover:italic transition-all duration-500">{s.title}</h3>
                <p className="text-[10px] uppercase tracking-[0.4em] text-white/20 mt-4 md:mt-0 max-w-xs">{s.description}</p>
              </motion.div>
            ))}
          </div>
          <p className="mt-40 text-sm italic text-white/40 border-l border-white/10 pl-8">
            "Project budgets and strategic roadmaps are discussed <br /> through direct consultation to ensure precision."
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <footer id="contact" className="py-80 px-10 md:px-24 bg-black">
        <div className="flex flex-col items-center text-center">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-[8vw] font-black leading-none mb-32 tracking-tighter"
          >
            LET'S BUILD <br /> <span className="text-white/10 italic">EXCEPTIONAL</span>
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 w-full max-w-5xl">
            <div className="flex flex-col items-center gap-6 group interactive-link">
              <Mail className="text-white/20 group-hover:text-white transition-colors" />
              <a href="mailto:thalaraam894@gmail.com" className="text-2xl font-bold border-b border-transparent hover:border-white transition-all">thalaraam894@gmail.com</a>
            </div>
            <div className="flex flex-col items-center gap-6 group interactive-link">
              <Phone className="text-white/20 group-hover:text-white transition-colors" />
              <a href="tel:+918870186387" className="text-2xl font-bold border-b border-transparent hover:border-white transition-all">+91 88701 86387</a>
            </div>
          </div>
        </div>

        <div className="mt-80 flex flex-col md:flex-row justify-between items-end text-[9px] uppercase tracking-[0.5em] text-white/10">
          <p>© 2024 SHRREE RAAM — DIGITAL ARCHITECT</p>
          <p>STAY UNREASONABLE.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;