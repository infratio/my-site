"use client";

import { useState, useEffect } from "react";
import { motion, useSpring } from "framer-motion";
import { ArrowRight, Mail, Send, ExternalLink, Terminal } from "lucide-react";

// --- DATA ---
const SKILLS = {
  Cybersecurity: ["Ethical Hacking", "Network Security", "Threat Analysis", "Vulnerability Assessment", "Digital Security", "Secure Software Practices"],
  Programming: ["HTML", "CSS", "JavaScript", "TypeScript", "Python", "Node.js"],
  Development: ["Full Stack Development", "REST APIs", "Git", "GitHub", "VS Code"],
  AI: ["AI Integrations", "Prompt Engineering", "AI Automation", "LLM Workflows"],
  Systems: ["Linux", "Terminal", "Networking", "Automation"],
  Blockchain: ["Cryptocurrency", "Blockchain Ecosystems", "Telegram Ecosystem", "TON", "DeFi Exploration"],
  Trading: ["Forex", "Risk Management", "Market Structure", "Technical Analysis"]
};

const PROJECTS = [
  { title: "AI Fake News Detection", desc: "AI-powered tool leveraging LLM workflows to detect and flag misinformation.", tech: ["Python", "AI Integrations", "APIs"] },
  { title: "Cybersecurity Research", desc: "Comprehensive threat analysis and vulnerability assessment research repository.", tech: ["Linux", "Networking", "Security"] },
  { title: "Telegram Automation Bot", desc: "Automation script interacting with TON blockchain and managing fragment handles.", tech: ["TypeScript", "Node.js", "APIs"] },
  { title: "Trading Risk Calculator", desc: "Risk management calculator optimizing technical setups for macro trades.", tech: ["JavaScript", "React", "CSS"] },
  { title: "Linux Productivity Toolkit", desc: "Bash scripts and automation tools for terminal productivity.", tech: ["Terminal", "Linux", "Bash"] },
  { title: "Portfolio Website", desc: "High-tech, minimalistic personal portfolio built with Next.js.", tech: ["Next.js", "React", "Tailwind"] },
  { title: "AI Automation Dashboard", desc: "Centralized dashboard for managing AI workflows and prompt engineering tasks.", tech: ["Full Stack", "Node.js"] },
  { title: "Developer Utilities", desc: "Open-source development utilities prioritizing secure software practices.", tech: ["TypeScript", "Git", "VS Code"] }
];

const EXPERIENCE = [
  { role: "Cybersecurity Graduate", desc: "Studied cybersecurity with a focus on AI, software security, networking, and threat analysis.", responsibilities: [] },
  { role: "IT Intern", desc: "Worked on technical support, hardware replacement, system maintenance, and enterprise data migration.", responsibilities: ["Keyboard replacement", "Device troubleshooting", "Data migration", "IT support"] }
];

const TECHNOLOGIES = ["Linux", "Git", "GitHub", "VS Code", "Node.js", "Python", "HTML", "CSS", "JavaScript", "TypeScript", "APIs", "AI", "Docker (learning)", "Networking"];
const INTERESTS = ["Cybersecurity", "Artificial Intelligence", "Software Engineering", "Linux", "Automation", "Blockchain", "Forex Trading", "Cryptocurrency", "Open Source", "Productivity", "UI Design", "Emerging Technology"];

// --- COMPONENTS ---

export default function Portfolio() {
  const [isHovering, setIsHovering] = useState(false);
  
  const cursorX = useSpring(0, { damping: 25, stiffness: 120, mass: 0.5 });
  const cursorY = useSpring(0, { damping: 25, stiffness: 120, mass: 0.5 });

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      cursorX.set(e.clientX - 16);
      cursorY.set(e.clientY - 16);
    };
    window.addEventListener("mousemove", updateMousePosition);
    return () => window.removeEventListener("mousemove", updateMousePosition);
  }, [cursorX, cursorY]);

  const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } } };
  const stagger = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.05 } } };

  return (
    <div className="relative min-h-screen bg-black overflow-y-auto snap-y snap-proximity h-screen w-full">
      
      {/* Custom Cursor */}
      <motion.div 
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-white/50 pointer-events-none z-50 flex items-center justify-center mix-blend-difference"
        style={{ x: cursorX, y: cursorY }}
        animate={{ scale: isHovering ? 1.5 : 1, backgroundColor: isHovering ? "rgba(255,255,255,1)" : "rgba(255,255,255,0)" }}
      >
        <div className="w-1 h-1 bg-white rounded-full" />
      </motion.div>

      {/* Grid Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-grid-pattern opacity-40"></div>
      </div>

      <main className="relative z-10 max-w-6xl mx-auto px-6" onMouseOver={(e) => {
        const target = e.target as HTMLElement;
        if (target.tagName === 'A' || target.tagName === 'BUTTON' || target.closest('a') || target.closest('button')) {
          setIsHovering(true);
        } else {
          setIsHovering(false);
        }
      }}>

        {/* HERO SECTION */}
        <section className="snap-start min-h-screen flex flex-col justify-center gap-8 py-20">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="flex flex-col gap-6">
            <div className="flex items-center gap-3 text-gray-500 text-xs uppercase tracking-widest">
              <Terminal size={14} /> <span>System.init()</span>
            </div>
            <div>
              <h1 className="text-5xl sm:text-7xl lg:text-8xl font-medium tracking-tight text-white mb-2">Joshua Olowe</h1>
              <p className="text-xl sm:text-2xl text-gray-500">also known as <span className="text-white">Infratio</span></p>
            </div>
            <p className="text-sm sm:text-base text-gray-400 leading-relaxed max-w-3xl border-l-2 border-gray-800 pl-6 py-2">
              Cybersecurity Graduate • Software Developer • AI Builder • Linux Enthusiast<br/>
              Automation Engineer • Forex & Crypto Trader • Telegram Ecosystem Explorer<br/>
              Open Source Learner • Content Creator
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <a href="#projects" className="px-6 py-3 bg-white text-black font-medium hover:bg-gray-200 transition-all flex items-center gap-2 text-sm">
                View Projects <ArrowRight size={14} />
              </a>
              <a href="#contact" className="px-6 py-3 border border-gray-800 text-white hover:border-gray-400 transition-all text-sm">
                Contact
              </a>
              <a href="https://github.com/infratio" target="_blank" rel="noreferrer" className="px-6 py-3 border border-gray-800 text-gray-400 hover:text-white hover:border-gray-400 transition-all flex items-center gap-2 text-sm">
                <ExternalLink size={14} /> GitHub
              </a>
            </div>
          </motion.div>
        </section>

        {/* ABOUT ME */}
        <section id="about" className="snap-start min-h-screen flex flex-col justify-center py-20">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeUp} className="flex flex-col gap-8 max-w-4xl">
            <h2 className="text-sm font-medium text-gray-500 uppercase tracking-widest">01. About Me</h2>
            <div className="space-y-6 text-gray-300 text-base sm:text-lg leading-relaxed">
              <p>I am a cybersecurity graduate passionate about building secure software, automation systems, AI-powered tools, and modern web applications.</p>
              <p>I enjoy solving technical problems and continuously expanding my knowledge across software engineering, cybersecurity, artificial intelligence, Linux, networking, cloud technologies, blockchain ecosystems, and financial markets.</p>
              <p>Outside software development, I actively study forex and cryptocurrency markets, particularly market structure, risk management, and blockchain innovation.</p>
              <p>I enjoy experimenting with automation, APIs, Telegram bots, AI workflows, and developer tooling.</p>
              <p className="text-white border-l-2 border-white pl-6 py-1">I believe in clean design, efficient systems, and lifelong learning.</p>
            </div>
          </motion.div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="snap-start min-h-screen flex flex-col justify-center py-20">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={stagger} className="flex flex-col gap-12">
            <h2 className="text-sm font-medium text-gray-500 uppercase tracking-widest">02. Skills</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
              {Object.entries(SKILLS).map(([category, skills]) => (
                <motion.div key={category} variants={fadeUp} className="flex flex-col gap-4">
                  <h3 className="text-white border-b border-gray-800 pb-2 text-sm">{category}</h3>
                  <ul className="flex flex-col gap-2 text-gray-400 text-sm">
                    {skills.map((skill) => <li key={skill} className="hover:text-white transition-colors">{skill}</li>)}
                  </ul>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="snap-start min-h-screen flex flex-col justify-center py-20">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={stagger} className="flex flex-col gap-12">
            <h2 className="text-sm font-medium text-gray-500 uppercase tracking-widest">03. Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {PROJECTS.map((project, index) => (
                <motion.div key={index} variants={fadeUp} className="group p-6 border border-gray-900 bg-white/[0.02] hover:bg-white/[0.04] backdrop-blur-sm hover:border-gray-600 transition-all flex flex-col justify-between gap-8 h-full">
                  <div className="flex flex-col gap-3">
                    <h3 className="text-lg text-white group-hover:translate-x-1 transition-transform">{project.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{project.desc}</p>
                  </div>
                  <div className="flex flex-col gap-5">
                    <div className="flex flex-wrap gap-2 text-xs text-gray-400">
                      {project.tech.map((t) => <span key={t} className="px-2 py-1 bg-black border border-gray-800">{t}</span>)}
                    </div>
                    <div className="flex gap-4 text-xs font-medium uppercase tracking-wider">
                      <button className="text-gray-500 hover:text-white flex items-center gap-2 transition-colors"><ExternalLink size={14} /> Source</button>
                      <button className="text-gray-500 hover:text-white flex items-center gap-2 transition-colors"><ExternalLink size={14} /> Demo</button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* EXPERIENCE, TECH & INTERESTS */}
        <section id="experience" className="snap-start min-h-screen flex flex-col justify-center py-20 gap-20">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={stagger} className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Experience Timeline */}
            <div className="flex flex-col gap-12">
              <h2 className="text-sm font-medium text-gray-500 uppercase tracking-widest">04. Experience</h2>
              <div className="flex flex-col gap-10 border-l border-gray-900 pl-6 ml-2">
                {EXPERIENCE.map((exp, index) => (
                  <motion.div key={index} variants={fadeUp} className="relative flex flex-col gap-3">
                    <div className="absolute -left-[31px] top-1.5 h-2 w-2 bg-black border border-gray-500 rounded-full" />
                    <h3 className="text-base text-white">{exp.role}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{exp.desc}</p>
                    {exp.responsibilities.length > 0 && (
                      <ul className="text-gray-400 text-sm list-none space-y-1 mt-2">
                        {exp.responsibilities.map((res) => <li key={res} className="before:content-['-'] before:mr-2 before:text-gray-600">{res}</li>)}
                      </ul>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Tech & Interests */}
            <div className="flex flex-col gap-16">
              <div className="flex flex-col gap-6">
                <h2 className="text-sm font-medium text-gray-500 uppercase tracking-widest">05. Technologies</h2>
                <div className="flex flex-wrap gap-2">
                  {TECHNOLOGIES.map((tech) => (
                    <span key={tech} className="px-3 py-1.5 border border-gray-900 text-xs text-gray-400 hover:border-gray-500 hover:text-white transition-colors">{tech}</span>
                  ))}
                </div>
              </div>
              <div className="flex flex-col gap-6">
                <h2 className="text-sm font-medium text-gray-500 uppercase tracking-widest">06. Interests</h2>
                <div className="flex flex-wrap gap-2">
                  {INTERESTS.map((interest) => (
                    <span key={interest} className="px-3 py-1.5 bg-gray-900/30 text-xs text-gray-400 hover:bg-white hover:text-black transition-colors">{interest}</span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* PHILOSOPHY & CONTACT */}
        <section id="contact" className="snap-start min-h-screen flex flex-col justify-between py-20 pt-32">
          
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="flex justify-center text-center">
            <h2 className="text-3xl md:text-5xl font-medium text-gray-600 tracking-tight">
              Build. <span className="text-white">Learn.</span> Secure. <span className="text-gray-400">Repeat.</span>
            </h2>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="flex flex-col gap-8 w-full">
            <h2 className="text-sm font-medium text-gray-500 uppercase tracking-widest">07. Connect</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-0 border border-gray-900">
              <a href="https://github.com/infratio" target="_blank" rel="noreferrer" className="group flex flex-col gap-4 p-6 border-b sm:border-r border-gray-900 hover:bg-white/[0.02] transition-colors">
                <ExternalLink size={20} className="text-gray-500 group-hover:text-white transition-colors" />
                <div>
                  <p className="text-white text-sm">GitHub</p>
                  <p className="text-gray-600 text-xs mt-1">@infratio</p>
                </div>
              </a>
              <a href="https://t.me/infratio" target="_blank" rel="noreferrer" className="group flex flex-col gap-4 p-6 border-b lg:border-r border-gray-900 hover:bg-white/[0.02] transition-colors">
                <Send size={20} className="text-gray-500 group-hover:text-white transition-colors" />
                <div>
                  <p className="text-white text-sm">Telegram</p>
                  <p className="text-gray-600 text-xs mt-1">@infratio</p>
                </div>
              </a>
              <a href="https://x.com/0ufoc" target="_blank" rel="noreferrer" className="group flex flex-col gap-4 p-6 border-b sm:border-r border-gray-900 hover:bg-white/[0.02] transition-colors">
                <ExternalLink size={20} className="text-gray-500 group-hover:text-white transition-colors" />
                <div>
                  <p className="text-white text-sm">X (Twitter)</p>
                  <p className="text-gray-600 text-xs mt-1">@0ufoc</p>
                </div>
              </a>
              <a href="https://instagram.com/infratio" target="_blank" rel="noreferrer" className="group flex flex-col gap-4 p-6 border-b lg:border-r border-gray-900 hover:bg-white/[0.02] transition-colors">
                <ExternalLink size={20} className="text-gray-500 group-hover:text-white transition-colors" />
                <div>
                  <p className="text-white text-sm">Instagram</p>
                  <p className="text-gray-600 text-xs mt-1">@infratio</p>
                </div>
              </a>
              <a href="mailto:hello@infratio.dev" className="group flex flex-col gap-4 p-6 hover:bg-white/[0.02] transition-colors">
                <Mail size={20} className="text-gray-500 group-hover:text-white transition-colors" />
                <div>
                  <p className="text-white text-sm">Email</p>
                  <p className="text-gray-600 text-xs mt-1">Say Hello</p>
                </div>
              </a>
            </div>
          </motion.div>

          <footer className="mt-20 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-600 border-t border-gray-900 pt-8">
            <p className="uppercase tracking-widest">Joshua Olowe // Infratio</p>
            <p>Built with modern web technologies. &copy; {new Date().getFullYear()}</p>
          </footer>
        </section>

      </main>
    </div>
  );
}