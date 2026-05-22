import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

import { 
  Sparkles, ArrowRight, BarChart3, Target, BadgeCheck, 
  Search, Rocket, Zap, ShieldCheck, MousePointerClick, 
  Users, Megaphone 
} from 'lucide-react';

import SEO from '../../components/SEO';

const campaignCards = [
  {
    title: 'Ecommerce Conversions',
    desc: 'Personalized campaigns that boost sales with stronger targeting and optimized creatives.',
    icon: MousePointerClick,
  },
  {
    title: 'Lead Generation Campaigns',
    desc: 'Contextual targeting for quality leads, better connections, and higher conversions.',
    icon: Users,
  },
  {
    title: 'Brand Awareness Campaigns',
    desc: 'Build genuine connections with targeted marketing and memorable audience touchpoints.',
    icon: Megaphone,
  },
];

const leadServices = [
  'Paid Advertising Campaigns',
  'Landing Page Optimization',
  'Funnel Design & Strategy',
  'Email Marketing & Automation',
  'CRM Integration & Lead Management',
  'Audience Research & Targeting',
];

// Animated SVG Component using Framer Motion
function PerformanceSvg() {
  return (
    <svg viewBox="0 0 620 480" className="w-full max-w-[620px]" aria-hidden="true">
      <defs>
        <linearGradient id="pmPink" x1="0" x2="1">
          <stop offset="0%" stopColor="#e81c7e" />
          <stop offset="100%" stopColor="#6b21a8" />
        </linearGradient>
        <linearGradient id="pmTeal" x1="0" x2="1">
          <stop offset="0%" stopColor="#22c55e" />
          <stop offset="100%" stopColor="#14b8a6" />
        </linearGradient>
        <filter id="pmShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="20" stdDeviation="18" floodOpacity="0.2" />
        </filter>
      </defs>

      {/* Rotating Orbit */}
      <motion.circle 
        animate={{ rotate: 360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        style={{ originX: "310px", originY: "240px" }}
        cx="310" cy="240" r="190" fill="none" stroke="url(#pmPink)" strokeWidth="2" strokeDasharray="10 16" opacity="0.45" 
      />

      {/* Main Dashboard Panel */}
      <rect x="120" y="86" width="380" height="260" rx="30" fill="currentColor" opacity="0.08" filter="url(#pmShadow)" />
      <rect x="150" y="120" width="320" height="48" rx="16" fill="currentColor" opacity="0.14" />
      <circle cx="176" cy="144" r="6" fill="#ef4444" />
      <circle cx="198" cy="144" r="6" fill="#f59e0b" />
      <circle cx="220" cy="144" r="6" fill="#22c55e" />

      {/* Animated Bar Chart */}
      <motion.g 
        animate={{ y: [-5, 5, -5] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        transform="translate(180 280)"
      >
        <rect x="0" y="-40" width="24" height="40" rx="6" fill="url(#pmPink)" />
        <rect x="40" y="-70" width="24" height="70" rx="6" fill="url(#pmTeal)" />
        <rect x="80" y="-110" width="24" height="110" rx="6" fill="url(#pmPink)" />
      </motion.g>

      {/* Floating Target/Bullseye */}
      <motion.g 
        animate={{ y: [-8, 8, -8], scale: [1, 1.05, 1] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
        transform="translate(410 210)"
      >
        <circle cx="0" cy="0" r="40" fill="none" stroke="url(#pmTeal)" strokeWidth="12" />
        <circle cx="0" cy="0" r="16" fill="url(#pmPink)" />
      </motion.g>

      {/* Animated Upward Trend Line */}
      <motion.path 
        animate={{ strokeDashoffset: [520, 0, 520] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        d="M140 340 C 200 320, 260 220, 320 250 C 380 280, 440 140, 500 110" 
        fill="none" stroke="url(#pmPink)" strokeWidth="6" strokeLinecap="round" strokeDasharray="520" 
      />

      {/* Pulsing Dots */}
      <motion.circle animate={{ scale: [1, 1.4, 1], opacity: [1, 0.4, 1] }} transition={{ duration: 2, repeat: Infinity }} cx="92" cy="130" r="7" fill="#22c55e" />
      <motion.circle animate={{ scale: [1, 1.4, 1], opacity: [1, 0.4, 1] }} transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }} cx="520" cy="354" r="8" fill="#f59e0b" />
      <motion.circle animate={{ scale: [1, 1.4, 1], opacity: [1, 0.4, 1] }} transition={{ duration: 2.2, repeat: Infinity, delay: 1 }} cx="306" cy="54" r="6" fill="#38bdf8" />
    </svg>
  );
}

export default function PerformanceMarketing({ dark }) {
  const root = useRef(null);
  const navigate = useNavigate();

  // ==================================
  // Framer Motion Entry animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };
  // ==================================

  return (
    <>
      <SEO
        title="Digital Your Business Performance Marketing | Lead Generation"
        description="Transform your presence with Leading digital marketing agency offering SEO, Meta Ads, Google Ads, branding, content marketing & lead generation services."
        keywords="performance marketing agencies, paid advertising agency, digital advertising agencies, ecommerce marketing agencies, lead generation, top digital marketing companies"
      />

      <main
        ref={root}
        className={`min-h-screen overflow-hidden selection:bg-pink-500/30 ${
          dark ? 'bg-[#050811] text-white' : 'bg-slate-50 text-slate-900'
        }`}
      >
        {/* 1. HERO SECTION */}
        <section className="relative overflow-hidden">
          {/* Animated Background Glowing Blobs */}
          <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-[#e81c7e]/20 blur-[120px] mix-blend-screen animate-pulse" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-teal-500/20 blur-[150px] mix-blend-screen" style={{ animation: 'pulse 8s infinite alternate' }} />
          
          <div className="relative mx-auto grid min-h-[620px] max-w-7xl items-center gap-12 px-4 pb-20 pt-32 sm:px-6 lg:grid-cols-2 lg:pt-40">
            
            {/* Left Content */}
            <motion.div 
              initial="hidden" 
              animate="visible" 
              variants={staggerContainer} 
              className="z-10"
            >
              <motion.div variants={fadeInUp} className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-black uppercase tracking-[0.2em] shadow-sm border backdrop-blur-md ${dark ? 'bg-teal-500/10 text-teal-400 border-teal-500/20' : 'bg-teal-50 text-teal-600 border-teal-200'}`}>
                <Sparkles className="h-4 w-4" />
                Grow With Us
              </motion.div>

              <motion.h1 variants={fadeInUp} className="mt-6 max-w-2xl text-[clamp(2.5rem,5vw,4.5rem)] font-black leading-[1.1] tracking-tight">
                Performance Marketing That <span className="bg-gradient-to-r from-[#e81c7e] to-purple-500 bg-clip-text text-transparent">Scales Real Growth</span>
              </motion.h1>

              <motion.p variants={fadeInUp} className={`mt-6 max-w-xl text-lg leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
                Open Lens creates result-oriented, data-backed marketing campaigns
                that increase visibility, drive conversions, and maximize return on
                investment with measurable clarity.
              </motion.p>

              <motion.div variants={fadeInUp} className="mt-10 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => navigate('/contact')}
                  className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#e81c7e] to-pink-600 px-8 py-4 font-bold text-white transition-all hover:scale-105 hover:shadow-[0_0_40px_-10px_rgba(232,28,126,0.5)]"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Scale Your Results
                    <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </span>
                  <div className="absolute inset-0 bg-white/20 translate-y-full transition-transform group-hover:translate-y-0" />
                </button>

                <button
                  onClick={() => document.getElementById('lead-generation')?.scrollIntoView({ behavior: 'smooth' })}
                  className={`rounded-full border px-8 py-4 font-bold transition-all hover:scale-105 ${
                    dark ? 'border-white/20 bg-white/5 hover:bg-white/10 text-white' : 'border-gray-200 bg-white hover:bg-gray-50 hover:shadow-md'
                  }`}
                >
                  Explore Campaigns
                </button>
              </motion.div>
            </motion.div>

            {/* Right Floating Art */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, type: "spring", bounce: 0.4 }}
              className="relative mx-auto w-full max-w-[560px] z-10"
            >
              <PerformanceSvg />
              
              {/* Floating Stat Badge */}
              <motion.div 
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className={`absolute bottom-4 left-4 flex items-center gap-4 rounded-2xl p-5 shadow-2xl backdrop-blur-xl border ${dark ? 'bg-black/60 border-white/10' : 'bg-white/90 border-gray-100'}`}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#e81c7e] to-pink-500 text-white">
                  <BarChart3 className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-gray-500">Ad Spend ROI</p>
                  <p className={`text-2xl font-black ${dark ? 'text-white' : 'text-gray-900'}`}>Up to 76%</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* 2. BRAND LOGOS SECTION */}
        <section className="relative mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 z-20">
          <h2 className={`text-sm font-bold uppercase tracking-[0.3em] ${dark ? 'text-gray-500' : 'text-gray-400'}`}>
            Trusted by leading brands globally
          </h2>
        </section>

        {/* 3. CAMPAIGN CARDS SECTION */}
        <section className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 z-20">
          <div className="text-center md:text-left md:max-w-2xl">
            <h2 className="text-[clamp(2rem,4vw,3rem)] font-black leading-tight">
              Campaigns built to <span className="text-[#e81c7e]">dominate</span>
            </h2>
            <p className={`mt-4 text-lg ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
              Powered by deep audience insights, rigorous creative testing, and continuous algorithmic optimization.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {campaignCards.map((card, i) => {
              const Icon = card.icon;
              return (
                <motion.article
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: i * 0.15 }}
                  key={card.title}
                  className={`group relative overflow-hidden rounded-3xl border p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${
                    dark 
                      ? 'border-white/10 bg-[#0a0f1e] hover:border-[#e81c7e]/50 hover:shadow-[#e81c7e]/10' 
                      : 'border-gray-100 bg-white shadow-sm hover:border-pink-200'
                  }`}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-[#e81c7e]/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  
                  <div className="relative z-10">
                    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#e81c7e] to-[#6b21a8] text-white shadow-lg transition-transform group-hover:scale-110 group-hover:rotate-3">
                      <Icon className="h-7 w-7" />
                    </div>
                    <h3 className="text-2xl font-black">{card.title}</h3>
                    <p className={`mt-4 leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
                      {card.desc}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </section>

        {/* 4. LEAD GENERATION BLOCK */}
        <section id="lead-generation" className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 z-20">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className={`relative overflow-hidden rounded-[2.5rem] border p-8 sm:p-12 lg:p-16 ${
              dark ? 'border-white/10 bg-gradient-to-br from-[#0a0f1e] to-[#050811]' : 'border-teal-100 bg-gradient-to-br from-teal-50 to-emerald-50'
            }`}
          >
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-96 h-96 bg-teal-500/20 blur-[100px] rounded-full pointer-events-none" />

            <div className="relative z-10 grid gap-12 lg:grid-cols-[1fr_1fr] items-center">
              <div>
                <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-400 to-emerald-600 text-white shadow-xl shadow-teal-500/20">
                  <Target className="h-8 w-8" />
                </div>
                <h2 className="text-[clamp(2rem,4vw,3rem)] font-black leading-tight">High-Quality Lead Generation</h2>
                <p className={`mt-6 text-lg leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
                  Turn prospects into paying customers with data-driven strategies. We identify, attract, and convert high-intent audiences perfectly aligned with your business goals.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {leadServices.map((service, i) => (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    key={service}
                    className={`flex items-center gap-4 rounded-2xl p-5 border transition-all hover:scale-105 ${
                      dark ? 'bg-white/5 border-white/5 hover:bg-white/10' : 'bg-white border-white shadow-sm hover:shadow-md'
                    }`}
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#e81c7e]/10">
                      <BadgeCheck className="h-6 w-6 text-[#e81c7e]" />
                    </div>
                    <span className="text-sm font-bold leading-tight">{service}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </section>

        {/* 5. PROCESS & FINAL CTA */}
        <section className="relative mx-auto max-w-7xl px-4 pb-32 pt-10 sm:px-6 z-20">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              ['1. Deep Strategy', 'We analyze your market, dissect competitors, and map the perfect funnel.', Search],
              ['2. Rapid Execution', 'High-performing creatives and copy are launched to capture intent.', Rocket],
              ['3. Brutal Scaling', 'We ruthlessly cut losers and scale winning ad sets to maximize ROI.', Zap],
            ].map(([title, desc, Icon], i) => (
              <motion.article
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                key={title}
                className={`relative rounded-3xl border p-8 transition-all hover:-translate-y-1 ${
                  dark ? 'border-white/10 bg-white/5' : 'border-gray-100 bg-white shadow-lg'
                }`}
              >
                <Icon className="h-10 w-10 text-[#e81c7e] mb-6" />
                <h3 className="text-xl font-black mb-3">{title}</h3>
                <p className={`text-sm leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-600'}`}>{desc}</p>
              </motion.article>
            ))}
          </div>

          {/* Final CTA Banner */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className={`mt-12 overflow-hidden rounded-3xl border p-10 text-center sm:p-16 ${
              dark ? 'border-[#e81c7e]/30 bg-gradient-to-b from-[#0a0f1e] to-[#12050b]' : 'border-pink-100 bg-gradient-to-b from-white to-pink-50'
            }`}
          >
            <ShieldCheck className="mx-auto h-12 w-12 text-[#e81c7e] mb-6" />
            <h3 className="text-[clamp(1.8rem,3vw,2.5rem)] font-black">Smart Scaling. Bigger Profits.</h3>
            <p className={`mx-auto mt-4 max-w-2xl text-lg leading-relaxed ${dark ? 'text-gray-300' : 'text-gray-600'}`}>
              Stop guessing with your ad spend. Let our performance experts find your most profitable audiences and scale them to the moon.
            </p>
            <button
              onClick={() => navigate('/contact')}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-bold text-[#e81c7e] shadow-xl transition-transform hover:scale-105"
            >
              Start Scaling Today
              <ArrowRight className="h-5 w-5" />
            </button>
          </motion.div>
        </section>
      </main>
    </>
  );
}