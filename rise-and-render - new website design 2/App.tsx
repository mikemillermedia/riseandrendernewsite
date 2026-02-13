
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Camera, Mic, Lightbulb, Settings, 
  ChevronRight, ArrowRight, BookOpen, 
  Zap, Clock, Target, CheckCircle2,
  X, Image as ImageIcon, Loader2,
  ExternalLink, AlertTriangle, MapPin, Sparkles, Globe, Laptop,
  Car, Star
} from 'lucide-react';
import FluidBackground from './components/FluidBackground';
import GradientText from './components/GlitchText';
import CustomCursor from './components/CustomCursor';
import AIChat from './components/AIChat';
import GearCard from './components/GearCard';
import SetupLab from './components/SetupLab';
import PricingSection from './components/PricingSection';
import LogoWall from './components/LogoWall';
import Testimonials from './components/Testimonials';
import BrandLogo from './components/BrandLogo';
import { GearItem } from './types';
import { generateWorkflowDiagram } from './services/geminiService';

const BRAND_WEBSITE = "https://riseandrenderdfw.com";

const GEAR_LIST: GearItem[] = [
  {
    id: 'v1',
    category: 'Visual Foundation',
    name: 'Sony ZV-E10 Mirrorless',
    details: 'The perfect balance of size and sensor power. Features best-in-class autofocus that keeps you sharp even when you move.',
    why: 'We choose this for its dedicated product showcase mode and reliable face tracking.',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 'v2',
    category: 'Visual Foundation',
    name: 'Sigma 16mm f/1.4 DC DN',
    details: 'The "YouTuber Lens". Its wide f/1.4 aperture creates that blurry background (bokeh) that immediately screams "Professional".',
    why: 'Sharpness that beats native Sony lenses at a fraction of the cost. The 16mm focal length is perfect for talking heads.',
    image: 'https://images.unsplash.com/photo-1617005082133-548c4dd27f35?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 'a1',
    category: 'Audio Authority',
    name: 'Shure MV7+ Podcast Mic',
    details: 'A hybrid USB/XLR dynamic microphone inspired by the legendary SM7B. Rejects background noise effectively.',
    why: 'It grows with you. Start with USB ease, upgrade to XLR authority later without buying a new mic.',
    image: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 'a2',
    category: 'Audio Control',
    name: 'Focusrite Scarlett 2i2',
    details: 'The interface that connects your pro XLR mic to your computer with pristine pre-amps.',
    why: 'Industry standard reliability. The "Air" mode adds a subtle high-frequency boost that adds clarity to vocals.',
    image: 'https://images.unsplash.com/photo-1598555728863-1c3902377858?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 'l1',
    category: 'Lighting Power',
    name: 'Amaran 100x S LED',
    details: 'A 100-watt bi-color point-source light. Bright enough to be your key light in any home studio.',
    why: 'The "S" series offers superior color accuracy (SSI), ensuring your skin tones look natural, not sickly.',
    image: 'https://images.unsplash.com/photo-1527011046414-4781f1f94f8c?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 'l2',
    category: 'Lighting Control',
    name: 'Aputure Light Dome SE',
    details: 'The softbox that turns harsh light into a wrapping, flattering glow. Includes grid for control.',
    why: 'Deep parabolic shape focuses the light on YOU, not your back wall. Essential for the "cinematic" look.',
    image: 'https://images.unsplash.com/photo-1588483977959-badc9896d009?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 'c1',
    category: 'Connection',
    name: 'Mogami Gold Studio XLR',
    details: 'Studio-grade microphone cables with gold contacts. Shielded to prevent electronic hum.',
    why: 'Cheap cables act as antennas for radio interference. Mogami is the standard for silent signal flow.',
    image: 'https://images.unsplash.com/photo-1555542385-64895690b240?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 's1',
    category: 'Support',
    name: 'Gator Frameworks Boom Arm',
    details: 'Desk-mounted broadcast arm with integrated cable management and 360-degree rotation.',
    why: 'Getting the mic off the desk and near your mouth is the #1 way to improve audio quality immediately.',
    image: 'https://images.unsplash.com/photo-1558564245-502a563910c5?q=80&w=1000&auto=format&fit=crop'
  }
];

const App: React.FC = () => {
  const [selectedGear, setSelectedGear] = useState<GearItem | null>(null);
  const [generatedDiagram, setGeneratedDiagram] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#050505]">
      <CustomCursor />
      <FluidBackground />
      <AIChat />

      {/* FIXED IDENTITY HEADER */}
      <div className="fixed top-0 left-0 w-full z-50 bg-[#050505]/80 backdrop-blur-md border-b border-white/5 px-6 py-4 flex justify-between items-center">
        <BrandLogo className="h-8 md:h-10 w-auto" />
        <button 
          onClick={() => scrollToSection('pricing')}
          className="bg-[#ff4d00] text-white text-[10px] md:text-xs font-black uppercase tracking-widest px-6 py-2.5 rounded-full shadow-lg shadow-orange-900/20 hover:scale-105 transition-all"
        >
          Start Your Podcast
        </button>
      </div>

      {/* HERO SECTION */}
      <section className="relative pt-48 pb-32 px-6 md:px-12 max-w-7xl mx-auto flex flex-col items-center text-center overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative w-full max-w-4xl aspect-video mb-16 rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl group"
        >
          {/* 
            NOTE: To use your own custom video file:
            1. Place your video file (e.g., 'studio.mp4') in the 'public' folder of your project.
            2. Change the src below to '/studio.mp4'.
            Currently using a stock video that matches the 'Wide Shot Studio' aesthetic.
          */}
          <video 
            src="https://videos.pexels.com/video-files/6953538/6953538-hd_1920_1080_25fps.mp4" 
            autoPlay 
            loop 
            muted 
            playsInline
            className="w-full h-full object-cover grayscale opacity-50 group-hover:opacity-70 transition-all duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />
        </motion.div>

        <GradientText 
          text="STOP BEING DFW'S BEST KEPT SECRET" 
          as="h1" 
          className="text-4xl md:text-8xl font-black max-w-5xl mb-10 leading-[0.95]" 
        />
        
        <p className="text-lg md:text-2xl text-slate-300 max-w-3xl mb-12 font-medium leading-relaxed">
          Your message has power. Your expertise has value. It's time for the world to hear it. 
          Stop trading your time for content. Let Rise & Render build your <span className="text-[#ff4d00] font-black italic underline decoration-2 underline-offset-4">authority engine</span> for you.
        </p>

        <div className="flex flex-col md:flex-row gap-6">
          <button onClick={() => scrollToSection('setup-lab-remote')} className="bg-[#ff4d00] text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-orange-500 transition-all shadow-xl shadow-orange-900/30 flex items-center gap-3">
            Start Your Podcast <ArrowRight className="w-5 h-5" />
          </button>
          <a 
            href="https://tally.so/r/lb6v5o" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="bg-white/5 border border-white/10 text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest transition-all hover:bg-white/10 backdrop-blur-md flex items-center justify-center"
          >
            Free Content Strategy Quiz
          </a>
        </div>
        
        <div className="mt-16 flex items-center gap-2 text-slate-500 font-bold uppercase tracking-widest text-[10px]">
          <MapPin className="w-3 h-3 text-[#ff4d00]" /> Studio located in Duncanville, TX
        </div>
      </section>

      {/* LOGO WALL (Social Proof) */}
      <LogoWall />

      {/* THE PROBLEM / THE SOLUTION SECTION */}
      <section className="py-24 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 1: The Problem */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="p-12 rounded-[3rem] bg-[#0d0d0d] border border-white/10 flex flex-col justify-between text-center min-h-[500px]"
          >
            <div>
              <h3 className="text-3xl md:text-5xl font-black mb-8 leading-tight">
                YOU'RE AN <span className="font-script text-[#ff4d00] text-5xl md:text-7xl block my-2">Expert</span> BUT YOU'RE INVISIBLE.
              </h3>
              <p className="text-slate-400 text-lg md:text-xl leading-relaxed">
                You don't have the time to learn complex editing software or manage a full production schedule. You want to be the Go-To Authority. 
                You know you're one of the best, but you need a platform to prove it.
              </p>
            </div>
          </motion.div>

          {/* Card 2: The Solution */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="p-12 rounded-[3rem] bg-[#0d0d0d] border border-white/10 flex flex-col justify-between text-center min-h-[500px] relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <Sparkles className="w-24 h-24 text-[#ff4d00]" />
            </div>
            <div>
              <h3 className="text-3xl md:text-5xl font-black mb-8 leading-tight">
                RECORD YOUR MONTH OF <span className="font-script text-[#ff4d00] text-5xl md:text-7xl block my-2">Content</span> ALL IN ONE AFTERNOON.
              </h3>
              <p className="text-slate-400 text-lg md:text-xl leading-relaxed">
                At Rise & Render, we turn one day of your time into weekly, high-impact content. You have the knowledge, but not the 20 extra hours 
                to film, edit, create clips, and post. 
              </p>
              <div className="mt-8 text-[#ff4d00] font-black text-2xl uppercase tracking-tighter">
                Filmed, Edited & Posted <span className="font-script block text-4xl mt-2 text-white">For You</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* DIRECTOR BIO SECTION */}
      <section className="py-24 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
             <div className="text-[#ff4d00] font-black uppercase tracking-[0.4em] text-xs mb-4">Meet the Force</div>
             <h2 className="text-4xl md:text-6xl font-black mb-8 uppercase tracking-tighter">Our Creative <span className="text-[#ff4d00]">Director</span></h2>
             <div className="space-y-6 text-slate-300 text-lg leading-relaxed">
               <p>
                 I'm <a href="https://mikemillermedia.com" target="_blank" rel="noopener noreferrer" className="text-white font-bold hover:text-[#ff4d00] transition-colors underline decoration-1 underline-offset-4">Mike Miller</a>, the creative force and strategic partner dedicated to helping experts, coaches, and entrepreneurs 
                 <span className="text-white font-bold"> Rise & Render </span> their authority through professional video podcasting.
               </p>
               <p>
                 For over a decade, I've been applying my expertise in strategic content development and polished design to help build powerful brands. 
                 Now, I leverage that full-cycle experience to deliver the precise solution you need: 
                 <span className="text-[#ff4d00] italic"> taking your raw knowledge and transforming it into a high-converting video presence.</span>
               </p>
               <p className="font-bold text-white">
                 Let's elevate your voice and Render your authority into the market leader you're meant to be.
               </p>
             </div>
             <a 
               href="https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ1LoNixj1RM4YW146aWMh93LtvKI0fJSi7vYjwaNiYRNIuMSxWn7CcKvFljdUfAgX9TnudIxnYQ"
               target="_blank"
               rel="noopener noreferrer"
               className="mt-10 inline-block px-8 py-4 border border-[#ff4d00] text-[#ff4d00] rounded-2xl font-black uppercase tracking-widest hover:bg-[#ff4d00] hover:text-white transition-all"
             >
               Connect with Mike
             </a>
          </div>
          <div className="order-1 lg:order-2">
            <div className="relative aspect-[4/5] rounded-[3rem] overflow-hidden border border-white/10 bg-[#111]">
               <img 
                 src="https://images.unsplash.com/photo-1577979749830-f1d742b96791?q=80&w=1000&auto=format&fit=crop" 
                 alt="Mike Miller" 
                 className="w-full h-full object-cover grayscale"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />
               <div className="absolute bottom-12 left-12 right-12">
                  <div className="text-white font-black text-3xl uppercase">Mike Miller</div>
                  <div className="text-[#ff4d00] font-bold text-sm tracking-widest uppercase">Creative Director & Founder</div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS (Moved Here) */}
      <Testimonials />

      {/* PRICING SECTION */}
      <PricingSection />

      {/* MOBILE STUDIO SECTION */}
      <section className="py-24 bg-[#0a0a0a] border-t border-white/5 relative overflow-hidden">
         <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            
            <div className="order-2 md:order-1 relative aspect-[4/5] md:aspect-square rounded-[3rem] overflow-hidden border border-white/10 group">
               <img 
                 src="https://images.unsplash.com/photo-1622760806844-933f993f412c?q=80&w=1000&auto=format&fit=crop" 
                 alt="Mobile Podcast Studio" 
                 className="w-full h-full object-cover grayscale opacity-50 group-hover:opacity-80 transition-all duration-700 transform group-hover:scale-105"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90" />
               <div className="absolute bottom-8 left-8 right-8">
                  <div className="flex items-center gap-3 mb-3">
                     <span className="flex h-3 w-3 relative">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff4d00] opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-[#ff4d00]"></span>
                     </span>
                     <span className="text-white font-bold text-xs uppercase tracking-widest">Mobile Unit Active</span>
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed">
                     Bringing broadcast capability to your executive office.
                  </p>
               </div>
            </div>

            <div className="order-1 md:order-2">
               <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ff4d00]/10 border border-[#ff4d00]/20 text-[#ff4d00] text-xs font-bold uppercase tracking-widest mb-6">
                 <Car className="w-4 h-4" /> We Come To You
               </div>
               <h2 className="text-4xl md:text-6xl font-black mb-6 uppercase tracking-tighter leading-none">
                 The Mobile <br/><span className="text-[#ff4d00]">Studio.</span>
               </h2>
               <p className="text-lg text-slate-400 mb-8 leading-relaxed">
                 Don't want to travel? No problem. We bring the entire studio—cameras, lighting, and audio—directly to your home or office.
               </p>
               
               <div className="bg-white/5 border border-white/10 rounded-3xl p-8 mb-8 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-6 opacity-[0.03]">
                    <Star className="w-32 h-32 text-white" />
                  </div>
                  <div className="relative z-10">
                     <h4 className="text-white font-bold text-lg uppercase tracking-wide mb-4 flex items-center gap-2">
                       <Star className="w-5 h-5 text-[#ff4d00] fill-[#ff4d00]" /> 
                       Proven Reliability
                     </h4>
                     <p className="text-slate-300 text-sm leading-relaxed mb-4">
                        "I've spent the last year serving as the dedicated mobile producer for an 
                        <span className="text-white font-bold"> 8-figure life & business coach in Los Angeles</span>. 
                        I know exactly what it takes to operate in high-stakes environments efficiently."
                     </p>
                  </div>
               </div>

               <div className="flex items-center gap-2 text-slate-500 text-xs font-bold uppercase tracking-widest">
                  <MapPin className="w-4 h-4 text-[#ff4d00]" />
                  <span>Serving Dallas, Fort Worth, & Beyond</span>
               </div>
            </div>

         </div>
      </section>

      {/* REMOTE SERVICES / GEAR / SETUP LAB SECTION */}
      <section id="remote-services" className="py-32 bg-[#080808] border-t border-white/5 relative overflow-hidden">
        {/* Background Accent */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#ff4d00] rounded-full mix-blend-screen filter blur-[150px] opacity-[0.05] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6">
              <Globe className="w-4 h-4 text-[#ff4d00]" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-white">Available Worldwide</span>
            </div>
            <h2 className="text-4xl md:text-7xl font-black mb-6 uppercase tracking-tighter">
              Not in Dallas? <br/>
              <span className="text-[#ff4d00]">We Build Remotely.</span>
            </h2>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto font-light">
              You don't need to step into our physical studio to leverage the Rise & Render system. 
              We offer strategic remote consulting to architect your perfect content engine, wherever you are.
            </p>
          </div>

          {/* SETUP LAB (Moved before Gear List) */}
          <div id="setup-lab-remote" className="mb-24 bg-[#050505] rounded-[3rem] border border-white/5 p-8 md:p-12 relative overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#ff4d00] to-transparent opacity-50" />
             <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                <div className="lg:col-span-4">
                  <h3 className="text-3xl font-bold mb-4">The Remote <span className="text-[#ff4d00]">Setup Lab</span></h3>
                  <p className="text-slate-400 mb-8 leading-relaxed">
                    Already have gear but hate how you look? Upload a photo of your current space. 
                    I'll diagnose the friction points and provide a custom optimization plan to get you looking professional.
                  </p>
                  <ul className="space-y-4 mb-8">
                    {[
                      "Lighting Analysis",
                      "Audio Reflection Check",
                      "Camera Angle Optimization",
                      "Cable Management Review"
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm font-bold text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-[#ff4d00]" /> {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="lg:col-span-8">
                   <SetupLab />
                </div>
             </div>
          </div>

          {/* GEAR LIST */}
          <div className="">
             <div className="flex items-center gap-4 mb-10">
                <Laptop className="w-6 h-6 text-[#ff4d00]" />
                <h3 className="text-2xl font-bold uppercase tracking-widest">The Recommended Loadout</h3>
             </div>
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {GEAR_LIST.map((item) => (
                  <GearCard key={item.id} item={item} onClick={() => setSelectedGear(item)} />
                ))}
             </div>
             <div className="mt-8 text-center mb-16">
                <p className="text-sm text-slate-500 italic">
                  *These are the exact tools we use to achieve broadcast quality results remotely.
                </p>
             </div>
          </div>

        </div>
      </section>

      {/* FOOTER CTA */}
      <section id="cta" className="py-32 bg-gradient-to-t from-orange-900/20 to-transparent">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-8xl font-black mb-8 leading-none tracking-tighter uppercase">It's Time To <span className="text-[#ff4d00]">Rise</span></h2>
          <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto">
            Our Duncanville studio is ready. Your message is ready. The only thing missing is you hitting record.
          </p>
          
          <div className="flex flex-col md:flex-row gap-6 justify-center">
            <a 
              href={BRAND_WEBSITE}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#ff4d00] text-white px-12 py-5 rounded-2xl font-black text-lg uppercase tracking-widest hover:bg-orange-500 transition-all shadow-2xl shadow-orange-900/40"
            >
              Start Your Podcast
            </a>
            <a 
              href="https://tally.so/r/lb6v5o" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="bg-white/5 border border-white/10 text-white px-12 py-5 rounded-2xl font-black text-lg uppercase tracking-widest hover:bg-white/10 transition-all inline-block"
            >
              Strategy Quiz
            </a>
          </div>
        </div>
      </section>

      <footer className="py-12 border-t border-white/5 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-8">
          <BrandLogo className="h-10 md:h-12 w-auto opacity-70 hover:opacity-100 transition-opacity" />
          <div className="flex flex-col md:items-end text-center md:text-right">
             <p className="text-slate-600 text-sm mb-2">© 2025 Rise and Render Studio. Duncanville, TX.</p>
             <a href={BRAND_WEBSITE} target="_blank" className="text-slate-500 hover:text-[#ff4d00] transition-colors font-bold uppercase tracking-widest text-[10px]">riseandrenderdfw.com</a>
          </div>
        </div>
      </footer>

      {/* Gear Modal */}
      <AnimatePresence>
        {selectedGear && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/90 backdrop-blur-xl"
            onClick={() => setSelectedGear(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 40 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-[#0a0a0a] border border-white/10 w-full max-w-4xl rounded-3xl overflow-hidden relative shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedGear(null)}
                className="absolute top-6 right-6 z-10 p-2 bg-black/50 rounded-full hover:bg-white hover:text-black transition-all"
              >
                <X className="w-6 h-6" />
              </button>
              
              <div className="flex flex-col md:flex-row">
                <div className="md:w-1/2 aspect-square md:aspect-auto">
                  <img src={selectedGear.image} alt={selectedGear.name} className="w-full h-full object-cover" />
                </div>
                <div className="md:w-1/2 p-8 md:p-12">
                  <span className="text-[#ff4d00] font-bold text-xs uppercase tracking-widest mb-2 block">{selectedGear.category}</span>
                  <h3 className="text-3xl font-bold mb-6">{selectedGear.name}</h3>
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-sm font-bold text-white/30 uppercase mb-2">The Capability</h4>
                      <p className="text-slate-300 leading-relaxed">{selectedGear.details}</p>
                    </div>
                    <div className="p-6 bg-[#ff4d00]/5 border border-[#ff4d00]/20 rounded-2xl">
                      <h4 className="text-sm font-bold text-[#ff4d00] uppercase mb-2">Why we chose it</h4>
                      <p className="text-slate-300 italic text-sm">"{selectedGear.why}"</p>
                    </div>
                  </div>
                  <button onClick={() => setSelectedGear(null)} className="mt-8 w-full py-4 bg-white/5 hover:bg-white/10 rounded-xl font-bold transition-all border border-white/5">
                    Return to System
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
