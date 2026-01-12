import React, { useState } from 'react';
import { 
  Code, 
  Cpu, 
  Bot, 
  ArrowRight, 
  Menu, 
  X, 
  CheckCircle, 
  BarChart, 
  Globe, 
  Server 
} from 'lucide-react';

const Landing1 = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-purple-500 selection:text-white">
      
      {/* --- Navigation --- */}
      <nav className="fixed w-full z-50 bg-slate-900/90 backdrop-blur-md border-b border-white/10 text-white transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-2xl font-bold tracking-tighter flex items-center gap-2">
            <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">N</span>
            </div>
            NextGen<span className="text-purple-400">.</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 text-sm font-medium text-slate-300">
            <a href="#services" className="hover:text-white transition-colors">Services</a>
            <a href="#projects" className="hover:text-white transition-colors">Projects</a>
            <a href="#process" className="hover:text-white transition-colors">Process</a>
            <a href="#about" className="hover:text-white transition-colors">About</a>
          </div>

          <div className="hidden md:block">
            <button className="px-6 py-2.5 bg-white text-slate-900 text-sm font-bold rounded-full hover:bg-purple-50 transition-colors">
              Let's Talk
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden bg-slate-900 border-t border-white/10 absolute w-full p-6 flex flex-col gap-4">
            <a href="#services" className="text-slate-300 hover:text-white">Services</a>
            <a href="#projects" className="text-slate-300 hover:text-white">Projects</a>
            <a href="#about" className="text-slate-300 hover:text-white">About</a>
            <button className="w-full py-3 bg-purple-600 text-white rounded-lg">Let's Talk</button>
          </div>
        )}
      </nav>

      {/* --- Section 1: Hero (Visual Reference: Large Image + Overlay) --- */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-slate-900">
        {/* Abstract Background Gradient */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-40 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/50 via-purple-900/20 to-slate-900"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center md:text-left md:flex md:items-end md:justify-between w-full pb-20 pt-32">
          <div className="md:w-2/3 space-y-6">
            <span className="inline-block py-1 px-3 border border-purple-500/50 rounded-full text-purple-300 text-xs tracking-widest uppercase mb-4">
              Agency_2026
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white tracking-tight leading-[1.1]">
              Digital Brains.<br />
              Physical <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400">Backbones.</span>
            </h1>
            <p className="text-lg text-slate-400 max-w-xl leading-relaxed">
              We unify your ecosystem. Custom software, intelligent AI agents, and robust hardware infrastructure—all from one partner.
            </p>
            <div className="pt-8 flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-4 bg-white text-slate-900 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-purple-50 transition-all">
                Start Project <ArrowRight size={18} />
              </button>
              <button className="px-8 py-4 border border-white/20 text-white rounded-full font-medium hover:bg-white/10 transition-all backdrop-blur-sm">
                View Portfolio
              </button>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50 animate-bounce">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-white to-transparent"></div>
        </div>
      </section>

      {/* --- Section 2: Insights/Stats (Visual Reference: Clean metrics row) --- */}
      <section className="py-24 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-3xl font-bold mb-16 flex items-center gap-2">
            Insights<span className="w-12 h-1 bg-purple-600 block mt-2"></span>
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            <div>
              <p className="text-sm font-semibold text-slate-500 mb-2">Projects Delivered</p>
              <h4 className="text-5xl md:text-6xl font-bold text-slate-900">150+</h4>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-500 mb-2">Client Retention</p>
              <h4 className="text-5xl md:text-6xl font-bold text-slate-900">98%</h4>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-500 mb-2">Lines of Code</p>
              <h4 className="text-5xl md:text-6xl font-bold text-slate-900">2M+</h4>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-500 mb-2">Hardware Nodes</p>
              <h4 className="text-5xl md:text-6xl font-bold text-slate-900">500+</h4>
            </div>
          </div>
        </div>
      </section>

      {/* --- Section 3: Featured Projects (Visual Reference: Grid images) --- */}
      <section id="projects" className="py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-16">
            <h2 className="text-4xl font-bold text-slate-900">_Featured Projects</h2>
            <button className="hidden md:flex items-center gap-2 text-sm font-bold uppercase tracking-widest hover:text-purple-600 transition-colors">
              View All Works <ArrowRight size={16} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Project 1 - Software */}
            <div className="group relative cursor-pointer">
              <div className="aspect-[4/5] bg-slate-200 overflow-hidden relative">
                 {/* Placeholder for Project Image */}
                 <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-slate-900/0 transition-all duration-500"></div>
                 <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop" alt="Project 1" className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700" />
                 
                 {/* Hover Overlay */}
                 <div className="absolute inset-0 bg-purple-900/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="text-center text-white p-6">
                        <span className="text-xs font-bold uppercase tracking-widest border border-white/30 px-3 py-1 rounded-full">SaaS</span>
                        <h3 className="text-2xl font-bold mt-4">LogiTrack Dashboard</h3>
                        <p className="mt-2 text-sm text-purple-200">MERN Stack + Realtime Data</p>
                    </div>
                 </div>
              </div>
              <div className="mt-6">
                <div className="flex gap-2 mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-widest bg-white border border-slate-200 px-2 py-1">React</span>
                    <span className="text-[10px] font-bold uppercase tracking-widest bg-white border border-slate-200 px-2 py-1">Node</span>
                </div>
                <h3 className="text-xl font-bold">LogiTrack Analytics</h3>
                <p className="text-slate-500 text-sm mt-1">Supply chain visualization platform.</p>
              </div>
            </div>

            {/* Project 2 - AI */}
            <div className="group relative cursor-pointer md:mt-12">
              <div className="aspect-[4/5] bg-slate-200 overflow-hidden relative">
                 <img src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1965&auto=format&fit=crop" alt="Project 2" className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700" />
                 
                 <div className="absolute inset-0 bg-purple-900/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="text-center text-white p-6">
                        <span className="text-xs font-bold uppercase tracking-widest border border-white/30 px-3 py-1 rounded-full">AI Automation</span>
                        <h3 className="text-2xl font-bold mt-4">FinCalc Chatbot</h3>
                        <p className="mt-2 text-sm text-purple-200">LLM Integration + n8n Workflow</p>
                    </div>
                 </div>
              </div>
              <div className="mt-6">
                <div className="flex gap-2 mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-widest bg-white border border-slate-200 px-2 py-1">Python</span>
                    <span className="text-[10px] font-bold uppercase tracking-widest bg-white border border-slate-200 px-2 py-1">OpenAI</span>
                </div>
                <h3 className="text-xl font-bold">FinAssist AI</h3>
                <p className="text-slate-500 text-sm mt-1">Automated financial advisory agent.</p>
              </div>
            </div>

            {/* Project 3 - Hardware */}
            <div className="group relative cursor-pointer">
              <div className="aspect-[4/5] bg-slate-200 overflow-hidden relative">
                 <img src="https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?q=80&w=2070&auto=format&fit=crop" alt="Project 3" className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700" />
                 
                 <div className="absolute inset-0 bg-purple-900/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="text-center text-white p-6">
                        <span className="text-xs font-bold uppercase tracking-widest border border-white/30 px-3 py-1 rounded-full">IoT & Hardware</span>
                        <h3 className="text-2xl font-bold mt-4">Smart Warehouse</h3>
                        <p className="mt-2 text-sm text-purple-200">Sensor Network + Server Setup</p>
                    </div>
                 </div>
              </div>
              <div className="mt-6">
                <div className="flex gap-2 mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-widest bg-white border border-slate-200 px-2 py-1">IoT</span>
                    <span className="text-[10px] font-bold uppercase tracking-widest bg-white border border-slate-200 px-2 py-1">Cisco</span>
                </div>
                <h3 className="text-xl font-bold">AgriTech Sensors</h3>
                <p className="text-slate-500 text-sm mt-1">Field monitoring hardware ecosystem.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Section 4: Philosophy/Split (Visual Reference: Image Left, Text Right) --- */}
      <section id="about" className="py-0 bg-slate-900 text-white overflow-hidden">
        <div className="flex flex-col md:flex-row h-auto md:h-[800px]">
          {/* Image Side */}
          <div className="w-full md:w-1/2 relative h-[500px] md:h-full">
            <img 
                src="https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=2069&auto=format&fit=crop" 
                alt="Team Meeting" 
                className="absolute inset-0 w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-purple-900/30 mix-blend-multiply"></div>
            <div className="absolute bottom-12 left-12 max-w-xs">
                <p className="text-sm font-mono text-purple-300 mb-2">/ THE PROBLEM</p>
                <p className="text-xl font-light">
                    "Most companies hire three different vendors for Software, AI, and Hardware. The result? Chaos."
                </p>
            </div>
          </div>

          {/* Content Side */}
          <div className="w-full md:w-1/2 p-12 md:p-24 flex flex-col justify-center bg-slate-900">
            <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-8">
              We believe in <br />
              <span className="text-purple-500">Unified Architecture_</span>
            </h2>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
              Software needs a home. We ensure your physical infrastructure is as smart as your code. By combining MERN stack development with on-site hardware support and AI automation, we close the gap between the digital and physical world.
            </p>
            
            <div className="space-y-6">
                <div className="flex items-start gap-4">
                    <div className="mt-1 p-2 bg-purple-500/10 rounded-lg text-purple-400"><Code size={20} /></div>
                    <div>
                        <h4 className="font-bold text-lg">Custom Software</h4>
                        <p className="text-slate-500 text-sm">Scalable SaaS & Apps built on React & Node.</p>
                    </div>
                </div>
                <div className="flex items-start gap-4">
                    <div className="mt-1 p-2 bg-purple-500/10 rounded-lg text-purple-400"><Bot size={20} /></div>
                    <div>
                        <h4 className="font-bold text-lg">AI Automation</h4>
                        <p className="text-slate-500 text-sm">Workflow automation via n8n & LLMs.</p>
                    </div>
                </div>
                <div className="flex items-start gap-4">
                    <div className="mt-1 p-2 bg-purple-500/10 rounded-lg text-purple-400"><Server size={20} /></div>
                    <div>
                        <h4 className="font-bold text-lg">Hardware & IoT</h4>
                        <p className="text-slate-500 text-sm">Networking, Sensors, and Physical Infra.</p>
                    </div>
                </div>
            </div>

            <div className="mt-12">
                <button className="px-8 py-4 bg-white text-slate-900 font-bold rounded-lg hover:bg-purple-50 transition-colors">
                    Our Philosophy
                </button>
            </div>
          </div>
        </div>
      </section>

      {/* --- Section 5: Services Grid (Visual Reference: Best Innovation) --- */}
      <section id="services" className="py-32 bg-purple-50/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-20 text-center max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold mb-4 text-slate-900">Best Innovation_</h2>
            <div className="flex justify-center gap-12 mt-8 text-left border-t border-slate-200 pt-8">
                <div className="max-w-xs">
                    <h5 className="font-bold text-sm mb-2">Digital Footprint</h5>
                    <p className="text-xs text-slate-500">With our purpose driven solutions we've able to enhance our clients digital footprint.</p>
                </div>
                <div className="max-w-xs hidden md:block">
                    <h5 className="font-bold text-sm mb-2">Social Growth</h5>
                    <p className="text-xs text-slate-500">Through effective strategies a significant change is visible on client portfolios.</p>
                </div>
                <div className="max-w-xs hidden md:block">
                    <h5 className="font-bold text-sm mb-2">Revenue Increment</h5>
                    <p className="text-xs text-slate-500">By incorporating what users need we're bringing huge increment for our clients sales.</p>
                </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Card 1 */}
            <div className="bg-white p-10 hover:shadow-2xl hover:shadow-purple-200/50 transition-all duration-300 border border-slate-100 group">
                <div className="w-14 h-14 bg-purple-100 text-purple-600 flex items-center justify-center rounded-2xl mb-8 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                    <Globe size={28} />
                </div>
                <h3 className="text-2xl font-bold mb-4">Web & App Dev</h3>
                <p className="text-slate-500 mb-8 leading-relaxed">
                    Full-cycle development using MERN stack. We build high-performance web applications and cross-platform mobile apps tailored to your business logic.
                </p>
                <ul className="space-y-2 mb-8 text-sm text-slate-600">
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-purple-500 rounded-full"></div> React / Next.js</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-purple-500 rounded-full"></div> Node.js Backend</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-purple-500 rounded-full"></div> Database Architecture</li>
                </ul>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-10 hover:shadow-2xl hover:shadow-purple-200/50 transition-all duration-300 border border-slate-100 group relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-purple-600 text-white text-xs font-bold px-3 py-1">POPULAR</div>
                <div className="w-14 h-14 bg-purple-100 text-purple-600 flex items-center justify-center rounded-2xl mb-8 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                    <Cpu size={28} />
                </div>
                <h3 className="text-2xl font-bold mb-4">AI Automation</h3>
                <p className="text-slate-500 mb-8 leading-relaxed">
                    Stop wasting hours on manual data entry. We deploy intelligent agents and workflow automations (n8n/Zapier) to handle your operations.
                </p>
                <ul className="space-y-2 mb-8 text-sm text-slate-600">
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-purple-500 rounded-full"></div> Custom Chatbots</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-purple-500 rounded-full"></div> n8n Workflows</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-purple-500 rounded-full"></div> Predictive Analytics</li>
                </ul>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-10 hover:shadow-2xl hover:shadow-purple-200/50 transition-all duration-300 border border-slate-100 group">
                <div className="w-14 h-14 bg-purple-100 text-purple-600 flex items-center justify-center rounded-2xl mb-8 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                    <Server size={28} />
                </div>
                <h3 className="text-2xl font-bold mb-4">Hardware & IoT</h3>
                <p className="text-slate-500 mb-8 leading-relaxed">
                    The physical foundation. We provide on-site server installation, networking, and custom IoT sensor prototyping for real-world data collection.
                </p>
                <ul className="space-y-2 mb-8 text-sm text-slate-600">
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-purple-500 rounded-full"></div> Server Maintenance</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-purple-500 rounded-full"></div> IoT Sensors</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-purple-500 rounded-full"></div> Embedded Systems</li>
                </ul>
            </div>
          </div>
        </div>
      </section>

      {/* --- Section 6: Testimonials (Visual Reference: Simple text testimonials) --- */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-16 text-slate-900">Testimonials_</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
               <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">PURPOSE DRIVEN</p>
               <p className="text-slate-600 mb-8 leading-relaxed">"The combination of their software development skills and hardware knowledge brought a unique vision that truly distinguished our logistics project from the rest."</p>
               <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-slate-200 rounded-full overflow-hidden">
                    <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="User" />
                  </div>
                  <div>
                    <h5 className="font-bold text-sm">Sarah Johnson</h5>
                    <p className="text-xs text-slate-500">Chief Executive Officer</p>
                  </div>
               </div>
            </div>

            <div>
               <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">BEST OF THE BEST</p>
               <p className="text-slate-600 mb-8 leading-relaxed">"Their talent in both AI automation and React development infused our project with a fresh perspective. We saved 40 hours a week on manual tasks."</p>
               <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-slate-200 rounded-full overflow-hidden">
                    <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="User" />
                  </div>
                  <div>
                    <h5 className="font-bold text-sm">Michael Thompson</h5>
                    <p className="text-xs text-slate-500">CTO, TechFlow</p>
                  </div>
               </div>
            </div>

            <div>
               <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">HARDWARE EXPERTS</p>
               <p className="text-slate-600 mb-8 leading-relaxed">"It's rare to find a web agency that can also come to your office and rewire your server rack. NextGen is the complete package."</p>
               <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-slate-200 rounded-full overflow-hidden">
                    <img src="https://randomuser.me/api/portraits/women/65.jpg" alt="User" />
                  </div>
                  <div>
                    <h5 className="font-bold text-sm">Emily Davis</h5>
                    <p className="text-xs text-slate-500">Operations Director</p>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Section 7: Footer / CTA (Visual Reference: Black footer with CTA) --- */}
      <footer className="bg-slate-950 text-white pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-6">
            
            {/* Big CTA */}
            <div className="text-center mb-24">
                <h2 className="text-5xl md:text-6xl font-bold mb-8">Book Free Consulting</h2>
                <button className="px-10 py-4 bg-white text-slate-900 rounded-full font-bold hover:bg-purple-500 hover:text-white transition-all duration-300 flex items-center gap-2 mx-auto">
                    Let's Talk <ArrowRight size={20} />
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-t border-white/10 pt-16">
                <div>
                    <h5 className="font-bold text-lg mb-6">Social</h5>
                    <ul className="space-y-4 text-slate-400 text-sm">
                        <li><a href="#" className="hover:text-white">Instagram</a></li>
                        <li><a href="#" className="hover:text-white">Twitter (X)</a></li>
                        <li><a href="#" className="hover:text-white">LinkedIn</a></li>
                    </ul>
                </div>
                <div>
                    <h5 className="font-bold text-lg mb-6">Quick Links</h5>
                    <ul className="space-y-4 text-slate-400 text-sm">
                        <li><a href="#" className="hover:text-white">Home</a></li>
                        <li><a href="#" className="hover:text-white">Services</a></li>
                        <li><a href="#" className="hover:text-white">Projects</a></li>
                        <li><a href="#" className="hover:text-white">Contact</a></li>
                    </ul>
                </div>
                <div>
                    <h5 className="font-bold text-lg mb-6">Help</h5>
                    <ul className="space-y-4 text-slate-400 text-sm">
                        <li><a href="#" className="hover:text-white">Terms of Service</a></li>
                        <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                        <li><a href="#" className="hover:text-white">FAQs</a></li>
                    </ul>
                </div>
                <div>
                    <h5 className="font-bold text-lg mb-6">Contact</h5>
                    <ul className="space-y-4 text-slate-400 text-sm">
                        <li className="flex items-start gap-2">
                             <span>250 Hawtown Road, New York</span>
                        </li>
                        <li>+91 98765 43210</li>
                        <li>hello@nextgen.com</li>
                    </ul>
                </div>
            </div>

            <div className="mt-16 text-center text-slate-600 text-sm">
                <p>Copyright @NextGen Digital - All Rights Reserved.</p>
            </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing1;