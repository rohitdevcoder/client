import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { 
  Code, 
  Cpu, 
  Bot, 
  ArrowRight, 
  Menu, 
  X, 
  Globe, 
  Server,
  ChevronDown,
  Zap,
  ArrowUpRight,
  Layers,
  ShieldCheck,
  Smartphone,
  Rocket
} from 'lucide-react';

/* --- Reusable Components --- */

const FadeIn = ({ children, delay = 0, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.5, delay, ease: "easeOut" }}
    className={className}
  >
    {children}
  </motion.div>
);

const BentoCard = ({ children, className = "", delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className={`bg-[#0a0a0a] border border-white/10 p-8 rounded-2xl hover:border-purple-500/50 hover:shadow-[0_0_30px_-5px_rgba(168,85,247,0.15)] transition-all duration-500 relative overflow-hidden group ${className}`}
  >
    <div className="absolute inset-0 bg-linear-to-br from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
    <div className="relative z-10 h-full flex flex-col">
        {children}
    </div>
  </motion.div>
);

const AccordionItem = ({ question, answer, isOpen, onClick }) => {
  return (
    <div className="border-b border-white/10 last:border-0">
      <button 
        className="w-full py-6 flex justify-between items-center text-left focus:outline-none group"
        onClick={onClick}
      >
        <span className={`text-lg font-bold transition-colors ${isOpen ? 'text-purple-400' : 'text-slate-200 group-hover:text-purple-400'}`}>{question}</span>
        <ChevronDown 
          className={`transform transition-transform duration-300 text-slate-500 group-hover:text-purple-400 ${isOpen ? 'rotate-180 text-purple-400' : ''}`} 
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-slate-400 leading-relaxed max-w-2xl">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* --- Main Component --- */

const LandingP = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    return scrollY.onChange((latest) => {
      setIsScrolled(latest > 50);
    });
  }, [scrollY]);

  return (
    <div className="min-h-screen bg-[#030014] font-sans text-white selection:bg-purple-500/30 selection:text-purple-200 overflow-x-hidden">
      
      {/* --- Navigation (Floating Dock) --- */}
      <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
        <nav className={`
            flex items-center justify-between px-6 py-3 rounded-full transition-all duration-300
            ${isScrolled || isMenuOpen ? 'bg-[#030014]/80 backdrop-blur-xl border border-white/10 shadow-xl shadow-black/50 w-full max-w-5xl' : 'bg-transparent border border-transparent w-full max-w-7xl'}
        `}>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-linear-to-br from-purple-600 to-indigo-600 rounded-lg flex items-center justify-center text-white font-bold shadow-lg shadow-purple-500/20">
              D
            </div>
            <span className="font-bold text-lg tracking-tight text-white">Doltech<span className="text-purple-500">.</span></span>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {['Services', 'Work', 'Process', 'FAQ'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-medium text-slate-400 hover:text-white transition-colors">
                {item}
              </a>
            ))}
          </div>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <button className="hidden md:flex items-center gap-2 px-5 py-2.5 bg-white text-black text-sm font-bold rounded-full hover:bg-purple-50 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-white/10">
              Get Started
            </button>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2 text-white bg-white/10 rounded-full">
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-[#030014] pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6 text-2xl font-bold">
              {['Services', 'Work', 'Process', 'FAQ'].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setIsMenuOpen(false)} className="text-white hover:text-purple-400 transition-colors">
                  {item}
                </a>
              ))}
              <button className="w-full py-4 bg-purple-600 text-white rounded-xl mt-4 font-bold">Get Started</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- Section 1: Hero (Dark Tech) --- */}
      <section className="relative pt-40 pb-20 md:pt-48 md:pb-32 px-6 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-150 h-150 bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-125 h-125 bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none"></div>

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-purple-300 text-xs font-bold uppercase tracking-wider mb-8 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
              </span>
              Innovating the Future
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white tracking-tighter leading-[1.05] mb-8">
              Digital Excellence. <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-400 via-pink-400 to-indigo-400 animate-gradient-x">Technological Mastery.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
              We engineer custom software, AI solutions, and robust infrastructure. Transforming businesses into digital powerhouses.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button className="px-8 py-4 bg-white text-black rounded-full font-bold text-sm hover:bg-slate-200 transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.3)] flex items-center justify-center gap-2">
                Start Building <ArrowRight size={16} />
              </button>
              <button className="px-8 py-4 bg-white/5 border border-white/10 text-white rounded-full font-bold text-sm hover:bg-white/10 transition-all backdrop-blur-md">
                Our Portfolio
              </button>
            </div>
          </FadeIn>
        </div>

        {/* Hero Visual */}
        <FadeIn delay={0.2} className="mt-20 max-w-6xl mx-auto relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-purple-900/20 bg-[#0a0a0a]">
           <div className="aspect-video md:aspect-21/9 relative bg-black overflow-hidden group">
              <img 
                src="https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=2670&auto=format&fit=crop" 
                alt="Dashboard" 
                className="object-cover w-full h-full opacity-60 group-hover:scale-105 transition-transform duration-1000 mix-blend-screen" 
              />
              <div className="absolute inset-0 bg-linear-to-t from-[#030014] via-transparent to-transparent" />
              
              {/* Floating Cards within Hero */}
              <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 bg-black/60 backdrop-blur-md p-4 pr-8 rounded-2xl border border-white/20 shadow-lg">
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">System Status</div>
                  <div className="flex items-center gap-2 text-2xl font-bold text-white">
                      Online <span className="text-green-400 text-sm font-medium bg-green-500/10 border border-green-500/20 px-2 py-0.5 rounded-full">99.9%</span>
                  </div>
              </div>
           </div>
        </FadeIn>
      </section>

      {/* --- Section 2: Logo Cloud (Marquee) --- */}
      <section className="py-10 bg-[#030014] border-y border-white/5 overflow-hidden relative">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-linear-to-r from-[#030014] to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-linear-to-l from-[#030014] to-transparent z-10" />
        
        <div className="flex whitespace-nowrap overflow-hidden">
          <div className="animate-marquee flex gap-20 items-center min-w-full px-8">
            {['Microsoft', 'Google', 'Amazon', 'Spotify', 'Uber', 'Airbnb', 'Netflix', 'Tesla'].map((tech, i) => (
                <span key={i} className="text-2xl font-bold text-slate-700 hover:text-white transition-colors cursor-default uppercase tracking-widest">{tech}</span>
            ))}
             {['Microsoft', 'Google', 'Amazon', 'Spotify', 'Uber', 'Airbnb', 'Netflix', 'Tesla'].map((tech, i) => (
                <span key={`dup-${i}`} className="text-2xl font-bold text-slate-700 hover:text-white transition-colors cursor-default uppercase tracking-widest">{tech}</span>
            ))}
          </div>
        </div>
      </section>

      {/* --- Section 3: Bento Grid Services --- */}
      <section id="services" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">Our Expertise.</h2>
            <p className="text-xl text-slate-400 max-w-2xl">We don't just build websites. We build comprehensive digital ecosystems.</p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[350px]">
            
            {/* Card 1: Software (Large) */}
            <BentoCard className="md:col-span-2 md:row-span-1 bg-[#0a0a0a]">
               <div className="flex justify-between items-start mb-auto">
                  <div className="p-3 bg-purple-500/10 rounded-xl border border-purple-500/20">
                    <Layers className="text-purple-400" size={24} />
                  </div>
                  <span className="px-3 py-1 bg-white/5 rounded-full text-xs font-bold border border-white/10 text-slate-300">CORE</span>
               </div>
               <div>
                  <h3 className="text-2xl font-bold mb-3 text-white">Custom Software Development</h3>
                  <p className="text-slate-400 mb-6 max-w-md">Scalable SaaS platforms, enterprise portals, and high-performance web apps built on modern stacks.</p>
                  <div className="flex gap-2 flex-wrap">
                    {['React', 'Next.js', 'Node.js', 'AWS'].map(tag => (
                        <span key={tag} className="text-xs font-bold text-slate-300 bg-white/5 border border-white/10 px-2 py-1 rounded-md">{tag}</span>
                    ))}
                  </div>
               </div>
            </BentoCard>

            {/* Card 2: AI (Vertical) */}
            <BentoCard className="md:row-span-2 bg-linear-to-b from-[#1a1033] to-[#0a0a0a] group border-purple-500/20">
               <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay"></div>
               <div className="relative z-10 h-full flex flex-col">
                   <div className="p-3 bg-purple-500/20 rounded-xl w-fit mb-auto border border-purple-500/30">
                     <Bot className="text-purple-300" size={24} />
                   </div>
                   
                   <div className="mt-auto">
                       <h3 className="text-2xl font-bold mb-3 text-white">AI Solutions</h3>
                       <p className="text-slate-400 mb-6 text-sm leading-relaxed">
                           Intelligent automation, predictive analytics, and custom LLM integrations to power your business logic.
                       </p>
                       <ul className="space-y-3">
                           {['Natural Language Processing', 'Computer Vision', 'Data Mining'].map(item => (
                               <li key={item} className="flex items-center gap-2 text-sm text-slate-300">
                                   <Zap size={14} className="text-purple-400" /> {item}
                               </li>
                           ))}
                       </ul>
                   </div>
               </div>
            </BentoCard>

            {/* Card 3: Cloud */}
            <BentoCard>
                <div className="p-3 bg-blue-500/10 rounded-xl w-fit mb-6 border border-blue-500/20">
                    <Globe className="text-blue-400" size={24} />
                </div>
                <h3 className="text-xl font-bold mb-2 text-white">Cloud Architecture</h3>
                <p className="text-slate-400 text-sm">Secure, scalable, and cost-effective cloud infrastructure design and management.</p>
            </BentoCard>

            {/* Card 4: Mobile */}
            <BentoCard>
                <div className="p-3 bg-pink-500/10 rounded-xl w-fit mb-6 border border-pink-500/20">
                    <Smartphone className="text-pink-400" size={24} />
                </div>
                <h3 className="text-xl font-bold mb-2 text-white">Mobile Development</h3>
                <p className="text-slate-400 text-sm">Native and cross-platform mobile applications that deliver seamless user experiences.</p>
            </BentoCard>

          </div>
        </div>
      </section>

      {/* --- Section 4: Process --- */}
      <section id="process" className="py-32 bg-[#050505] border-y border-white/5 relative">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row gap-16">
            <div className="md:w-1/3">
              <h2 className="text-4xl font-bold mb-6 tracking-tight text-white">Our Process.</h2>
              <p className="text-slate-400 text-lg leading-relaxed mb-8">
                A streamlined, transparent approach to building world-class digital products. From concept to launch.
              </p>
              <button className="text-white font-bold border-b-2 border-purple-500 pb-1 hover:text-purple-400 transition-colors">
                View Detailed Roadmap
              </button>
            </div>
            
            <div className="md:w-2/3 grid gap-12">
                {[
                    { title: "Discovery & Strategy", desc: "We analyze your business goals and define a strategic roadmap for success." },
                    { title: "Design & Prototyping", desc: "We create intuitive designs and interactive prototypes to validate ideas." },
                    { title: "Development", desc: "We build robust, scalable solutions using the latest technologies." },
                    { title: "Launch & Growth", desc: "We deploy your product and provide ongoing support for continuous improvement." }
                ].map((step, i) => (
                    <FadeIn key={i} delay={i * 0.1} className="flex gap-6 group">
                        <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-slate-500 font-mono text-sm group-hover:border-purple-500 group-hover:text-purple-400 transition-colors bg-white/5">
                            0{i + 1}
                        </div>
                        <div>
                            <h3 className="text-xl font-bold mb-2 text-white">{step.title}</h3>
                            <p className="text-slate-400 leading-relaxed max-w-md">{step.desc}</p>
                        </div>
                    </FadeIn>
                ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- Section 5: Featured Work --- */}
      <section id="work" className="py-32 px-6 bg-[#030014]">
        <div className="max-w-7xl mx-auto">
            <FadeIn className="flex justify-between items-end mb-20">
                <div>
                    <h2 className="text-4xl font-bold mb-4 tracking-tight text-white">Selected Projects</h2>
                    <p className="text-slate-400">Innovation delivered.</p>
                </div>
                <button className="hidden md:flex items-center gap-2 text-sm font-bold text-white hover:text-purple-400 transition-colors">
                    View All Projects <ArrowRight size={16} />
                </button>
            </FadeIn>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                {/* Project 1 */}
                <FadeIn className="group cursor-pointer">
                    <div className="bg-[#0a0a0a] rounded-3xl overflow-hidden border border-white/10 aspect-4/3 mb-6 relative">
                         <div className="absolute inset-0 bg-purple-900/20 group-hover:bg-purple-900/0 transition-colors z-10" />
                         <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop" className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700" alt="Work" />
                    </div>
                    <div className="flex justify-between items-start">
                        <div>
                            <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors">FinTech Dashboard</h3>
                            <p className="text-slate-500">Data Visualization • React</p>
                        </div>
                        <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-purple-600 group-hover:text-white transition-all text-slate-400">
                            <ArrowUpRight size={18} />
                        </div>
                    </div>
                </FadeIn>

                {/* Project 2 */}
                <FadeIn className="group cursor-pointer lg:mt-20">
                    <div className="bg-[#0a0a0a] rounded-3xl overflow-hidden border border-white/10 aspect-4/3 mb-6 relative">
                         <div className="absolute inset-0 bg-purple-900/20 group-hover:bg-purple-900/0 transition-colors z-10" />
                         <img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop" className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700" alt="Work" />
                    </div>
                    <div className="flex justify-between items-start">
                        <div>
                            <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors">E-Commerce Platform</h3>
                            <p className="text-slate-500">Next.js • Stripe Integration</p>
                        </div>
                        <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-purple-600 group-hover:text-white transition-all text-slate-400">
                            <ArrowUpRight size={18} />
                        </div>
                    </div>
                </FadeIn>
            </div>
        </div>
      </section>

      {/* --- Section 6: FAQ --- */}
      <section id="faq" className="py-32 bg-[#050505] border-t border-white/5">
        <div className="max-w-3xl mx-auto px-6">
          <FadeIn className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight text-white">FAQ</h2>
            <p className="text-slate-400">Common questions about our services.</p>
          </FadeIn>

          <div className="space-y-2">
            {[
              { q: "How do you handle project pricing?", a: "We offer both fixed-price project quotes and time-and-materials engagement models, depending on the scope and flexibility required." },
              { q: "What is your typical engagement duration?", a: "Engagements can range from a few weeks for a discovery phase to several months or years for ongoing development and support." },
              { q: "Do you provide post-launch support?", a: "Yes, we offer comprehensive support and maintenance packages to ensure your solution remains secure, up-to-date, and performant." }
            ].map((faq, index) => (
              <AccordionItem 
                key={index}
                question={faq.q}
                answer={faq.a}
                isOpen={openFaqIndex === index}
                onClick={() => setOpenFaqIndex(index === openFaqIndex ? -1 : index)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* --- Section 7: Footer --- */}
      <footer className="bg-[#030014] pt-20 pb-10 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-center mb-20 gap-8">
                <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-center md:text-left text-white">
                    Let's build something <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">extraordinary.</span>
                </h2>
                <button className="px-10 py-5 bg-white text-black rounded-full font-bold text-lg hover:bg-slate-200 transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.2)]">
                    Get in Touch
                </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-10 border-t border-white/10 pt-16 mb-16">
                <div className="col-span-2 md:col-span-1">
                    <div className="flex items-center gap-2 mb-4 font-bold text-xl text-white">
                        <div className="w-6 h-6 bg-linear-to-br from-purple-600 to-indigo-600 rounded text-white flex items-center justify-center text-xs">D</div>
                        Doltech.
                    </div>
                    <p className="text-slate-500 text-sm">
                        Innovating for a better tomorrow.
                    </p>
                </div>
                <div>
                    <h4 className="font-bold mb-4 text-white">Company</h4>
                    <ul className="space-y-2 text-sm text-slate-500">
                        <li><a href="#" className="hover:text-purple-400 transition-colors">About Us</a></li>
                        <li><a href="#" className="hover:text-purple-400 transition-colors">Careers</a></li>
                        <li><a href="#" className="hover:text-purple-400 transition-colors">Contact</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold mb-4 text-white">Services</h4>
                    <ul className="space-y-2 text-sm text-slate-500">
                        <li><a href="#" className="hover:text-purple-400 transition-colors">Software Dev</a></li>
                        <li><a href="#" className="hover:text-purple-400 transition-colors">AI Solutions</a></li>
                        <li><a href="#" className="hover:text-purple-400 transition-colors">Cloud Infra</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold mb-4 text-white">Connect</h4>
                    <ul className="space-y-2 text-sm text-slate-500">
                        <li><a href="#" className="hover:text-purple-400 transition-colors">Twitter</a></li>
                        <li><a href="#" className="hover:text-purple-400 transition-colors">LinkedIn</a></li>
                        <li><a href="#" className="hover:text-purple-400 transition-colors">Instagram</a></li>
                    </ul>
                </div>
            </div>

            <div className="text-center text-slate-600 text-xs font-medium">
                © 2026 Doltech Labs. All rights reserved.
            </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingP;