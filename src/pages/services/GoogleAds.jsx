import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Eye,
  FileText,
  Gauge,
  Globe2,
  LayoutDashboard,
  LineChart,
  Megaphone,
  MousePointerClick,
  Search,
  Settings,
  ShieldCheck,
  Target,
  Timer,
  TrendingUp,
  WalletCards,
  Zap,
} from 'lucide-react';

import SEO from '../../components/SEO';

const campaignTypes = [
  {
    title: 'Search Ads',
    desc: 'Show your business when customers actively search for your products or services.',
    icon: Search,
  },
  {
    title: 'Display Ads',
    desc: 'Reach audiences across websites and apps with visual brand campaigns.',
    icon: LayoutDashboard,
  },
  {
    title: 'Shopping Ads',
    desc: 'Promote products with purchase-focused campaigns built for ecommerce visibility.',
    icon: WalletCards,
  },
  {
    title: 'YouTube Ads',
    desc: 'Tell your story with video campaigns that build reach, traffic, and conversions.',
    icon: Megaphone,
  },
  {
    title: 'Remarketing',
    desc: 'Reconnect with previous visitors and bring warm audiences back to convert.',
    icon: Target,
  },
];

const choosePoints = [
  'Strategic campaign planning and execution',
  'Advanced keyword and competitor research',
  'High-converting ad creatives and copy',
  'Continuous monitoring and optimization',
  'Transparent reporting and insights',
  'ROI-driven approach',
];

const visibilityPoints = [
  'Certified SEM Experts',
  'Assured Confidentiality',
  'Transparent Reporting',
];

const insightPoints = [
  'Get Immediate Visibility',
  'Highly Targeted Traffic',
  'Budget Control',
  'Measurable Results',
  'Highly Flexible and Customizable',
];

const stats = [
  { value: 'PPC', label: 'Campaigns built for clicks that convert' },
  { value: 'ROAS', label: 'Return-focused optimization and reporting' },
  { value: 'Live', label: 'Fast launch after budget and keywords are ready' },
];

// Animated SVG Component using Framer Motion
function GoogleAdsSvg() {
  return (
    <svg viewBox="0 0 620 480" className="w-full max-w-[620px]" aria-hidden="true">
      <defs>
        <linearGradient id="gaBlue" x1="0" x2="1">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#2563eb" />
        </linearGradient>
        <linearGradient id="gaGreen" x1="0" x2="1">
          <stop offset="0%" stopColor="#22c55e" />
          <stop offset="100%" stopColor="#14b8a6" />
        </linearGradient>
        <linearGradient id="gaPink" x1="0" x2="1">
          <stop offset="0%" stopColor="#e81c7e" />
          <stop offset="100%" stopColor="#6b21a8" />
        </linearGradient>
      </defs>

      {/* Rotating Orbit */}
      <motion.circle 
        animate={{ rotate: 360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        style={{ originX: "310px", originY: "240px" }}
        cx="310" cy="240" r="190" fill="none" stroke="url(#gaBlue)" strokeWidth="2" strokeDasharray="10 16" opacity="0.45" 
      />

      <rect x="116" y="92" width="388" height="276" rx="32" fill="currentColor" opacity="0.08" />
      <rect x="150" y="128" width="320" height="48" rx="16" fill="currentColor" opacity="0.14" />
      <circle cx="176" cy="152" r="6" fill="#ef4444" />
      <circle cx="198" cy="152" r="6" fill="#f59e0b" />
      <circle cx="220" cy="152" r="6" fill="#22c55e" />

      {/* Floating Search Icon */}
      <motion.g 
        animate={{ y: [-8, 8, -8] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
        transform="translate(210 240)"
      >
        <circle r="52" fill="none" stroke="url(#gaBlue)" strokeWidth="13" />
        <path d="M38 38L88 88" stroke="url(#gaBlue)" strokeWidth="15" strokeLinecap="round" />
      </motion.g>

      {/* Floating Bars */}
      <motion.g 
        animate={{ y: [-5, 5, -5] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      >
        <rect x="340" y="272" width="26" height="48" rx="8" fill="url(#gaPink)" />
        <rect x="382" y="238" width="26" height="82" rx="8" fill="url(#gaGreen)" />
        <rect x="424" y="196" width="26" height="124" rx="8" fill="url(#gaBlue)" />
      </motion.g>

      {/* Animated Connection Line */}
      <motion.path 
        animate={{ strokeDashoffset: [520, 0, 520] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        d="M154 328C230 292 260 326 332 252C392 190 430 190 492 128" 
        fill="none" stroke="url(#gaPink)" strokeWidth="7" strokeLinecap="round" strokeDasharray="520" 
      />

      {/* Floating Cursor */}
      <motion.g 
        animate={{ x: [0, 16, 0], y: [0, -12, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        transform="translate(466 122)"
      >
        <path d="M0 0L54 28L30 37L20 64Z" fill="white" opacity="0.95" />
        <path d="M30 37L45 68" stroke="#111827" strokeWidth="7" strokeLinecap="round" />
      </motion.g>

      {/* Bouncing Badge */}
      <motion.g 
        animate={{ y: [5, -10, 5] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        transform="translate(110 352)"
      >
        <circle r="40" fill="url(#gaGreen)" />
        <path d="M-15 0l10 11L17-15" fill="none" stroke="white" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      </motion.g>

      {/* Pulsing Dots */}
      <motion.circle animate={{ scale: [1, 1.4, 1], opacity: [1, 0.4, 1] }} transition={{ duration: 2, repeat: Infinity }} cx="92" cy="140" r="7" fill="#22c55e" />
      <motion.circle animate={{ scale: [1, 1.4, 1], opacity: [1, 0.4, 1] }} transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }} cx="530" cy="338" r="8" fill="#f59e0b" />
      <motion.circle animate={{ scale: [1, 1.4, 1], opacity: [1, 0.4, 1] }} transition={{ duration: 2.2, repeat: Infinity, delay: 1 }} cx="316" cy="56" r="6" fill="#38bdf8" />
    </svg>
  );
}

export default function GoogleAds({ dark }) {
  const root = useRef(null);
  const navigate = useNavigate();

  // Framer Motion Variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  return (
    <main
      ref={root}
      className={`min-h-screen overflow-hidden selection:bg-blue-500/30 ${
        dark ? 'bg-[#050811] text-white' : 'bg-slate-50 text-gray-950'
      }`}
    >
      <SEO
        title="Expert Google PPC Agency | Google Marketing Services"
        description="Maximize your ROI with our expert Google marketing agency. We provide targeted Google Ads and paid advertising services for businesses."
        keywords="google ppc agency, google marketing agency, paid advertising agency, digital marketing services near me"
      />

      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden">
        {/* Animated Background Glowing Blobs */}
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-blue-500/20 blur-[120px] mix-blend-screen animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-cyan-500/20 blur-[150px] mix-blend-screen" style={{ animation: 'pulse 8s infinite alternate' }} />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-14 pt-28 sm:px-6 lg:grid-cols-2 lg:pt-32">
          
          {/* Left Content */}
          <motion.div 
            initial="hidden" 
            animate="visible" 
            variants={staggerContainer} 
            className="z-10"
          >
            <motion.div variants={fadeInUp} className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-black uppercase tracking-[0.2em] shadow-sm border backdrop-blur-md ${dark ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' : 'bg-blue-50 text-blue-600 border-blue-200'}`}>
              <MousePointerClick className="h-4 w-4" />
              Google Ads
            </motion.div>

            <motion.h1 variants={fadeInUp} className="mt-6 max-w-3xl text-[clamp(2.5rem,5vw,4.5rem)] font-black leading-[1.1] tracking-tight">
              Drive traffic, generate leads, and <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">grow with targeted ads.</span>
            </motion.h1>

            <motion.p variants={fadeInUp} className={`mt-6 max-w-2xl text-lg leading-relaxed ${dark ? 'text-gray-300' : 'text-gray-600'}`}>
              We create and manage highly targeted Google Ads campaigns designed
              to maximize visibility, improve conversions, and deliver measurable ROI.
            </motion.p>

            <motion.p variants={fadeInUp} className={`mt-4 max-w-2xl leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
              From keyword research and ad copywriting to bid management,
              campaign optimization, and performance tracking, every step is
              executed with precision.
            </motion.p>

            <motion.div variants={fadeInUp} className="mt-10 flex flex-wrap gap-4">
              <button
                onClick={() => navigate('/contact')}
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#e81c7e] to-pink-600 px-8 py-4 font-bold text-white transition-all hover:scale-105 hover:shadow-[0_0_40px_-10px_rgba(232,28,126,0.5)]"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Launch Campaign
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </span>
                <div className="absolute inset-0 bg-white/20 translate-y-full transition-transform group-hover:translate-y-0" />
              </button>

              <button
                onClick={() => document.getElementById('google-campaigns')?.scrollIntoView({ behavior: 'smooth' })}
                className={`rounded-full border px-8 py-4 font-bold transition-all hover:scale-105 ${
                  dark ? 'border-white/20 bg-white/5 hover:bg-white/10 text-white' : 'border-gray-200 bg-white hover:bg-gray-50 hover:shadow-md'
                }`}
              >
                View Campaigns
              </button>
            </motion.div>
          </motion.div>

          {/* Right Visual Art */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, type: "spring", bounce: 0.4 }}
            className="relative text-zinc-900 dark:text-white z-10"
          >
            <GoogleAdsSvg />

            {/* Floating Stat Card 1 */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className={`absolute left-4 top-8 hidden rounded-2xl border px-5 py-4 shadow-2xl backdrop-blur-xl md:block ${dark ? 'border-white/10 bg-white/10 text-white' : 'border-gray-100 bg-white/90 text-gray-900'}`}
            >
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500/20 text-blue-500">
                  <Zap className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider opacity-60">Visibility</p>
                  <p className="text-xl font-black">Immediate</p>
                </div>
              </div>
            </motion.div>

            {/* Floating Stat Card 2 */}
            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className={`absolute bottom-10 right-4 hidden rounded-2xl border px-5 py-4 shadow-2xl backdrop-blur-xl md:block ${dark ? 'border-white/10 bg-white/10 text-white' : 'border-gray-100 bg-white/90 text-gray-900'}`}
            >
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-pink-500/20 text-[#e81c7e]">
                  <LineChart className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider opacity-60">Optimization</p>
                  <p className="text-xl font-black">ROAS-first</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 2. STATS ROW */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 z-20 relative">
        <div className="grid gap-6 md:grid-cols-3">
          {stats.map((item, i) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              key={item.label}
              className={`rounded-[2rem] border p-8 text-center ${
                dark ? 'border-white/10 bg-gradient-to-b from-[#0b1020] to-[#050811]' : 'border-blue-100 bg-gradient-to-b from-blue-50/50 to-white shadow-lg'
              }`}
            >
              <p className="text-5xl font-black text-blue-500">{item.value}</p>
              <p className={`mt-3 text-sm font-bold uppercase tracking-wider ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. CAMPAIGNS GRID */}
      <section id="google-campaigns" className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 z-20">
        <div className="text-center md:text-left md:max-w-3xl">
          <h2 className="text-[clamp(2rem,4vw,3rem)] font-black leading-tight">
            Search, Display, Shopping, YouTube, and Remarketing
          </h2>
          <p className={`mt-4 text-lg leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
            We design, manage, and optimize campaigns across the Google Ads
            ecosystem to bring the right audience to your business at the right time.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-5">
          {campaignTypes.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.article
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.1 }}
                key={item.title}
                className={`group relative overflow-hidden rounded-3xl border p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${
                  dark 
                    ? 'border-white/10 bg-[#0a0f1e] hover:border-blue-500/50 hover:shadow-blue-500/10' 
                    : 'border-gray-100 bg-white shadow-sm hover:border-blue-300'
                }`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative z-10">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 text-white shadow-lg transition-transform group-hover:scale-110 group-hover:rotate-3">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-black">{item.title}</h3>
                  <p className={`mt-3 text-sm leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
                    {item.desc}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* 4. SPLIT FEATURE SECTION 1 */}
      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-12 sm:px-6 lg:grid-cols-2">
        <motion.div 
          initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
          className="relative min-h-[420px] overflow-hidden rounded-[2.5rem] shadow-2xl"
        >
          <img
            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=85"
            alt="Google Ads analytics dashboard"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-black/90 via-black/30 to-transparent" />
          <div className="absolute bottom-8 left-8 right-8 text-white">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-400 mb-2">Actionable insights</p>
            <h3 className="text-[clamp(1.8rem,3vw,2.5rem)] font-black leading-tight">We turn campaign data into growth decisions.</h3>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
          className={`rounded-[2.5rem] border p-8 sm:p-12 flex flex-col justify-center ${dark ? 'border-white/10 bg-[#0a0f1e]' : 'border-gray-100 bg-white shadow-xl'}`}
        >
          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 text-white shadow-lg">
            <Target className="h-7 w-7" />
          </div>
          <h2 className="text-[clamp(1.8rem,3vw,2.5rem)] font-black leading-tight">
            Why choose our Google Ads services?
          </h2>
          <p className={`mt-6 text-lg leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
            Our approach is simple: deliver measurable results. We focus on
            improving click-through rates, reducing cost per acquisition, and
            maximizing your return on ad spend.
          </p>

          <div className="mt-8 grid gap-4">
            {choosePoints.map((item, i) => (
              <motion.div 
                initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                key={item} 
                className={`flex items-center gap-4 rounded-2xl p-4 transition-colors hover:scale-[1.02] ${dark ? 'bg-white/5 hover:bg-white/10' : 'bg-gray-50 border hover:bg-white shadow-sm'}`}
              >
                <BadgeCheck className="h-6 w-6 shrink-0 text-[#e81c7e]" />
                <span className="font-bold">{item}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 5. VISIBILITY SECTION */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
          className={`overflow-hidden rounded-[3rem] border p-8 sm:p-12 lg:p-16 ${dark ? 'border-white/10 bg-gradient-to-br from-[#0a0f1e] to-[#050811]' : 'border-blue-100 bg-gradient-to-br from-blue-50 to-cyan-50 shadow-xl'}`}
        >
          <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <Eye className="h-12 w-12 text-blue-500 mb-6" />
              <h2 className="text-[clamp(2rem,4vw,3rem)] font-black leading-tight">
                Maximize your visibility today
              </h2>
              <p className={`mt-6 text-xl leading-relaxed ${dark ? 'text-gray-300' : 'text-gray-600'}`}>
                Getting your site to the top of Google organically takes time.
                Paid search advertising provides instant top-page visibility once
                your budget, keywords, and landing pages are ready.
              </p>
            </div>

            <div className="grid gap-4">
              {visibilityPoints.map((item, i) => (
                <motion.div 
                  initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  key={item} 
                  className={`flex items-center gap-4 rounded-2xl p-5 border shadow-sm transition-transform hover:scale-105 ${dark ? 'bg-[#050811] border-white/5' : 'bg-white border-white'}`}
                >
                  <ShieldCheck className="h-6 w-6 shrink-0 text-[#e81c7e]" />
                  <span className="font-bold text-lg">{item}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* 6. SPLIT FEATURE SECTION 2 */}
      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-12 sm:px-6 lg:grid-cols-2">
        <motion.div 
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className={`rounded-[2.5rem] border p-8 sm:p-12 ${dark ? 'border-white/10 bg-[#0a0f1e]' : 'border-gray-100 bg-white shadow-xl'}`}
        >
          <BarChart3 className="h-12 w-12 text-blue-500 mb-6" />
          <h2 className="text-[clamp(1.8rem,3vw,2.5rem)] font-black leading-tight mb-6">
            We turn information into actionable insights
          </h2>
          <p className={`text-lg leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
            As a leading search engine marketing agency, we drive immediate,
            highly targeted traffic to your website by placing ads when potential
            customers are actively searching for your selected keywords.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
          className={`rounded-[2.5rem] border p-8 sm:p-12 ${dark ? 'border-white/10 bg-[#0a0f1e]' : 'border-gray-100 bg-white shadow-xl'}`}
        >
          <Settings className="h-12 w-12 text-blue-500 mb-6" />
          <h2 className="text-[clamp(1.8rem,3vw,2.5rem)] font-black leading-tight mb-6">
            Flexible control over every campaign
          </h2>
          <p className={`text-lg leading-relaxed mb-8 ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
            We provide control over ad creatives, placements, scheduling, and
            budget allocation, allowing flexibility and efficiency at every stage.
          </p>

          <div className="grid gap-4">
            {insightPoints.map((item, i) => (
              <motion.div 
                initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                key={item} 
                className={`flex items-center gap-4 rounded-2xl p-4 transition-colors hover:scale-[1.02] ${dark ? 'bg-white/5 hover:bg-white/10' : 'bg-gray-50 border hover:bg-white shadow-sm'}`}
              >
                <Gauge className="h-5 w-5 shrink-0 text-[#e81c7e]" />
                <span className="font-bold">{item}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 7. FINAL CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-32 pt-12 sm:px-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
          className={`relative overflow-hidden rounded-[3rem] border p-10 text-center sm:p-20 ${
            dark ? 'border-blue-500/30 bg-gradient-to-b from-[#0a0f1e] to-[#050b1a]' : 'border-blue-200 bg-gradient-to-b from-blue-50 to-white shadow-2xl'
          }`}
        >
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-96 h-96 bg-blue-500/20 blur-[100px] rounded-full pointer-events-none" />
          
          <div className="relative z-10">
            <Timer className="mx-auto h-16 w-16 text-blue-500 mb-8" />
            <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-black leading-tight">
              Ready to get your ads live?
            </h2>
            <p className={`mx-auto mt-6 max-w-3xl text-xl leading-relaxed ${dark ? 'text-gray-300' : 'text-gray-600'}`}>
              Drive qualified traffic, increase conversions, and grow your business
              with professional Google Ads campaign management.
            </p>
            <button
              onClick={() => navigate('/contact')}
              className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#e81c7e] px-10 py-5 text-lg font-bold text-white transition-all hover:scale-105 hover:bg-[#d11670] hover:shadow-[0_0_40px_-10px_rgba(232,28,126,0.6)]"
            >
              Start Google Ads Campaign
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
