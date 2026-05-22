import { useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  CircleDollarSign,
  Eye,
  FileSearch,
  Globe2,
  Headphones,
  Link2,
  MapPin,
  PenTool,
  Search,
  Settings,
  ShieldAlert,
  ShoppingCart,
  Target,
  TrendingUp,
} from 'lucide-react';

import SEO from '../../components/SEO';

const benefits = [
  {
    title: 'Sustainable Growth',
    desc: 'Long-term SEO results that drive steady organic traffic without continuous ad spending.',
    icon: TrendingUp,
  },
  {
    title: 'Boosted Brand Visibility',
    desc: 'Higher search rankings that improve credibility, trust, and authority for your brand.',
    icon: Eye,
  },
  {
    title: 'Cost-Effective Marketing',
    desc: 'A budget-friendly digital growth channel with higher ROI and better conversions.',
    icon: CircleDollarSign,
  },
];

const seoServices = [
  {
    title: 'Technical SEO',
    desc: 'Speed, crawlability, indexing, schema, Core Web Vitals, and technical health optimization.',
    icon: Settings,
  },
  {
    title: 'SEO Audit',
    desc: 'Detailed website audit covering technical issues, content gaps, rankings, and opportunities.',
    icon: FileSearch,
  },
  {
    title: 'On-Page SEO',
    desc: 'Meta tags, headings, internal links, content structure, keyword mapping, and page optimization.',
    icon: Search,
  },
  {
    title: 'Off-Page SEO',
    desc: 'Authority building, quality backlinks, brand mentions, citations, and trust signals.',
    icon: Link2,
  },
  {
    title: 'Content Marketing',
    desc: 'SEO-focused content planning, blogs, landing pages, topic clusters, and content development.',
    icon: PenTool,
  },
  {
    title: 'Local SEO',
    desc: 'Google Business Profile, maps visibility, local keywords, reviews, and location-based ranking.',
    icon: MapPin,
  },
];

const focusPoints = [
  'Conversion-Focused Optimization',
  'Transparent Reporting',
  'Hassle-Free Support',
];

const seoTypes = [
  {
    title: 'SEO for Start-ups',
    label: 'Results that fit your needs',
    desc: 'Build search visibility from the foundation with smart keyword strategy, technical setup, and growth-focused content.',
    icon: Target,
  },
  {
    title: 'SEO for Local Business',
    label: 'Appear in local search results',
    desc: 'Rank better in local searches, maps, and nearby customer discovery moments.',
    icon: MapPin,
  },
  {
    title: 'SEO Penalty Removal',
    label: 'Honest advice for Google penalties',
    desc: 'Identify harmful issues, clean up risky signals, and rebuild your website reputation.',
    icon: ShieldAlert,
  },
  {
    title: 'E-Commerce SEO Services',
    label: 'Profits for your business',
    desc: 'Optimize category pages, product pages, technical structure, and purchase-focused search intent.',
    icon: ShoppingCart,
  },
  {
    title: 'International SEO Services',
    label: 'Selling worldwide',
    desc: 'Target global markets with multilingual, region-specific, and scalable international SEO planning.',
    icon: Globe2,
  },
];

const stats = [
  { value: 'SEO', label: 'Technical, local, content, and authority growth' },
  { value: '24/7', label: 'Monitoring and performance awareness' },
  { value: 'ROI', label: 'Organic growth built for measurable results' },
];

// Animated SVG Component using Framer Motion
function SeoSvg() {
  return (
    <svg viewBox="0 0 620 480" className="w-full max-w-[620px]" aria-hidden="true">
      <defs>
        <linearGradient id="seoPink" x1="0" x2="1">
          <stop offset="0%" stopColor="#e81c7e" />
          <stop offset="100%" stopColor="#6b21a8" />
        </linearGradient>
        <linearGradient id="seoGreen" x1="0" x2="1">
          <stop offset="0%" stopColor="#22c55e" />
          <stop offset="100%" stopColor="#14b8a6" />
        </linearGradient>
      </defs>

      {/* Rotating Orbit */}
      <motion.circle 
        animate={{ rotate: 360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        style={{ originX: "310px", originY: "240px" }}
        cx="310" cy="240" r="190" fill="none" stroke="url(#seoPink)" strokeWidth="2" strokeDasharray="10 16" opacity="0.45" 
      />

      <rect x="120" y="90" width="380" height="265" rx="32" fill="currentColor" opacity="0.08" />
      <rect x="154" y="126" width="310" height="46" rx="16" fill="currentColor" opacity="0.14" />
      <circle cx="180" cy="149" r="6" fill="#ef4444" />
      <circle cx="202" cy="149" r="6" fill="#f59e0b" />
      <circle cx="224" cy="149" r="6" fill="#22c55e" />

      {/* Floating Search Element */}
      <motion.g 
        animate={{ y: [-8, 8, -8] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
        transform="translate(220 236)"
      >
        <circle r="58" fill="none" stroke="url(#seoGreen)" strokeWidth="14" />
        <path d="M42 42L92 92" stroke="url(#seoGreen)" strokeWidth="16" strokeLinecap="round" />
      </motion.g>

      {/* Floating Chart Bars */}
      <motion.g 
        animate={{ y: [-5, 5, -5] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      >
        <rect x="350" y="250" width="26" height="58" rx="8" fill="url(#seoPink)" />
        <rect x="392" y="220" width="26" height="88" rx="8" fill="url(#seoGreen)" />
        <rect x="434" y="184" width="26" height="124" rx="8" fill="url(#seoPink)" />
      </motion.g>

      {/* Animated Connection Line */}
      <motion.path 
        animate={{ strokeDashoffset: [520, 0, 520] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        d="M160 330C230 270 280 328 342 250C392 188 430 192 486 136" 
        fill="none" stroke="url(#seoPink)" strokeWidth="7" strokeLinecap="round" strokeDasharray="520" 
      />

      {/* Bouncing Badge */}
      <motion.g 
        animate={{ y: [5, -10, 5] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        transform="translate(492 130)"
      >
        <circle r="42" fill="url(#seoGreen)" />
        <path d="M-17 0l11 12L19-16" fill="none" stroke="white" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      </motion.g>

      {/* Pulsing Dots */}
      <motion.circle animate={{ scale: [1, 1.4, 1], opacity: [1, 0.4, 1] }} transition={{ duration: 2, repeat: Infinity }} cx="104" cy="152" r="7" fill="#22c55e" />
      <motion.circle animate={{ scale: [1, 1.4, 1], opacity: [1, 0.4, 1] }} transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }} cx="526" cy="342" r="8" fill="#f59e0b" />
      <motion.circle animate={{ scale: [1, 1.4, 1], opacity: [1, 0.4, 1] }} transition={{ duration: 2.2, repeat: Infinity, delay: 1 }} cx="318" cy="58" r="6" fill="#38bdf8" />
    </svg>
  );
}

export default function SeoPage({ dark }) {
  const root = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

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
      className={`min-h-screen overflow-hidden selection:bg-emerald-500/30 ${
        dark ? 'bg-[#050811] text-white' : 'bg-slate-50 text-gray-950'
      }`}
    >
      <SEO 
        title="Professional SEO & Lead Generation Services"
        description="Improve your search rankings and drive traffic with top-tier SEO services. We are a leading digital marketing company focused on organic growth."
        keywords="digital marketing agency website, real estate digital marketing agency, digital marketing companies near me, best digital marketing agencies"
      />

      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden">
        {/* Animated Background Glowing Blobs */}
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-emerald-500/20 blur-[120px] mix-blend-screen animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-teal-500/20 blur-[150px] mix-blend-screen" style={{ animation: 'pulse 8s infinite alternate' }} />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-14 pt-28 sm:px-6 lg:grid-cols-2 lg:pt-32">
          
          {/* Left Content */}
          <motion.div 
            initial="hidden" 
            animate="visible" 
            variants={staggerContainer} 
            className="z-10"
          >
            <motion.div variants={fadeInUp} className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-black uppercase tracking-[0.2em] shadow-sm border backdrop-blur-md ${dark ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-emerald-50 text-emerald-600 border-emerald-200'}`}>
              <Search className="h-4 w-4" />
              SEO Services
            </motion.div>

            <motion.h1 variants={fadeInUp} className="mt-6 max-w-3xl text-[clamp(2.5rem,5vw,4.5rem)] font-black leading-[1.1] tracking-tight">
              Rise above your competitors with <span className="bg-gradient-to-r from-emerald-500 to-teal-400 bg-clip-text text-transparent">SEO that compounds.</span>
            </motion.h1>

            <motion.p variants={fadeInUp} className={`mt-6 max-w-2xl text-lg leading-relaxed ${dark ? 'text-gray-300' : 'text-gray-600'}`}>
              Choose Open Lens, a trusted SEO agency dedicated to strengthening
              your website reputation and improving visibility across search engines.
            </motion.p>

            <motion.p variants={fadeInUp} className={`mt-4 max-w-2xl leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
              We help your business stand out and rank above competitors with
              strategic, data-driven SEO solutions built for sustainable growth.
            </motion.p>

            <motion.div variants={fadeInUp} className="mt-10 flex flex-wrap gap-4">
              <button
                onClick={() => navigate('/contact')}
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#e81c7e] to-pink-600 px-8 py-4 font-bold text-white transition-all hover:scale-105 hover:shadow-[0_0_40px_-10px_rgba(232,28,126,0.5)]"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Get SEO Audit
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </span>
                <div className="absolute inset-0 bg-white/20 translate-y-full transition-transform group-hover:translate-y-0" />
              </button>

              <button
                onClick={() => document.getElementById('seo-services')?.scrollIntoView({ behavior: 'smooth' })}
                className={`rounded-full border px-8 py-4 font-bold transition-all hover:scale-105 ${
                  dark ? 'border-white/20 bg-white/5 hover:bg-white/10 text-white' : 'border-gray-200 bg-white hover:bg-gray-50 hover:shadow-md'
                }`}
              >
                Explore Services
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
            <SeoSvg />

            {/* Floating Stat Card 1 */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className={`absolute left-4 top-8 hidden rounded-2xl border px-5 py-4 shadow-2xl backdrop-blur-xl md:block ${dark ? 'border-white/10 bg-white/10 text-white' : 'border-gray-100 bg-white/90 text-gray-900'}`}
            >
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-500">
                  <TrendingUp className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider opacity-60">Organic Growth</p>
                  <p className="text-xl font-black">Sustainable</p>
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
                  <BarChart3 className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider opacity-60">Reports</p>
                  <p className="text-xl font-black">Transparent</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 2. BENEFITS ROW */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 z-20 relative">
        <div className="grid gap-6 md:grid-cols-3">
          {benefits.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.article
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                key={item.title}
                className={`rounded-[2rem] border p-8 transition-all hover:-translate-y-1 ${
                  dark ? 'border-white/10 bg-[#0a0f1e]' : 'border-gray-100 bg-white shadow-lg'
                }`}
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-400 text-white shadow-lg">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-black mb-3">{item.title}</h3>
                <p className={`text-sm leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
                  {item.desc}
                </p>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* 3. SEO SERVICES GRID */}
      <section id="seo-services" className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 z-20">
        <div className="text-center md:text-left md:max-w-3xl">
          <h2 className="text-[clamp(2rem,4vw,3rem)] font-black leading-tight">
            Comprehensive <span className="text-emerald-500">SEO services</span> for measurable growth
          </h2>
          <p className={`mt-4 text-lg leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
            Our expertise includes technical SEO, audits, on-page and off-page
            optimization, content marketing, link building, local SEO, and more.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {seoServices.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.article
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.1 }}
                key={item.title}
                className={`group relative overflow-hidden rounded-3xl border p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${
                  dark 
                    ? 'border-white/10 bg-[#0a0f1e] hover:border-emerald-500/50 hover:shadow-emerald-500/10' 
                    : 'border-gray-100 bg-white shadow-sm hover:border-emerald-300'
                }`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative z-10">
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-400 text-white shadow-lg transition-transform group-hover:scale-110 group-hover:rotate-3">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="text-2xl font-black mb-3">{item.title}</h3>
                  <p className={`text-sm leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
                    {item.desc}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* 4. SPLIT FEATURE SECTION */}
      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-12 sm:px-6 lg:grid-cols-2">
        <motion.div 
          initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
          className="relative min-h-[420px] overflow-hidden rounded-[2.5rem] shadow-2xl"
        >
          <img
            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=85"
            alt="SEO analytics and search growth strategy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-black/90 via-black/30 to-transparent" />
          <div className="absolute bottom-8 left-8 right-8 text-white">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-400 mb-2">Search growth</p>
            <h3 className="text-[clamp(1.8rem,3vw,2.5rem)] font-black leading-tight">Rank better, attract better traffic, convert better.</h3>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
          className={`rounded-[2.5rem] border p-8 sm:p-12 flex flex-col justify-center ${dark ? 'border-white/10 bg-[#0a0f1e]' : 'border-gray-100 bg-white shadow-xl'}`}
        >
          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-400 text-white shadow-lg">
            <Target className="h-7 w-7" />
          </div>
          <h2 className="text-[clamp(1.8rem,3vw,2.5rem)] font-black leading-tight">
            Our aim is for your brand to succeed online
          </h2>
          <p className={`mt-6 text-lg leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
            Our objective goes beyond improving search visibility. We focus on
            driving high-quality traffic that converts into measurable business
            results through technical excellence and creative content strategy.
          </p>

          <div className="mt-8 grid gap-4">
            {focusPoints.map((item, i) => (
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

      {/* 5. SEO SOLUTIONS GRID */}
      <section className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 z-20">
        <div className="text-center md:text-left md:max-w-3xl">
          <h2 className="text-[clamp(2rem,4vw,3rem)] font-black leading-tight">
            SEO solutions for every growth stage
          </h2>
          <p className={`mt-4 text-lg leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
            Explore our comprehensive range of SEO services tailored to fit your specific industry needs.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-5">
          {seoTypes.map((item, i) => {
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
                    ? 'border-white/10 bg-[#0a0f1e] hover:border-[#e81c7e]/50 hover:shadow-[#e81c7e]/10' 
                    : 'border-gray-100 bg-white shadow-sm hover:border-pink-300'
                }`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#e81c7e]/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative z-10">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#e81c7e] to-[#6b21a8] text-white shadow-lg transition-transform group-hover:scale-110 group-hover:rotate-3">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-black">{item.title}</h3>
                  <p className="mt-2 text-[10px] font-black uppercase tracking-[0.14em] text-emerald-500">
                    {item.label}
                  </p>
                  <p className={`mt-3 text-sm leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
                    {item.desc}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* 6. STATS ROW */}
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
                dark ? 'border-white/10 bg-gradient-to-b from-[#0b1020] to-[#050811]' : 'border-emerald-100 bg-gradient-to-b from-emerald-50/50 to-white shadow-lg'
              }`}
            >
              <p className="text-5xl font-black text-emerald-500">{item.value}</p>
              <p className={`mt-3 text-sm font-bold uppercase tracking-wider ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 7. FINAL CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-32 pt-12 sm:px-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
          className={`relative overflow-hidden rounded-[3rem] border p-10 text-center sm:p-20 ${
            dark ? 'border-emerald-500/30 bg-gradient-to-b from-[#0a0f1e] to-[#050b1a]' : 'border-emerald-200 bg-gradient-to-b from-emerald-50 to-white shadow-2xl'
          }`}
        >
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-96 h-96 bg-emerald-500/20 blur-[100px] rounded-full pointer-events-none" />
          
          <div className="relative z-10">
            <Headphones className="mx-auto h-16 w-16 text-emerald-500 mb-8" />
            <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-black leading-tight">
              Ready to grow your organic traffic?
            </h2>
            <p className={`mx-auto mt-6 max-w-3xl text-xl leading-relaxed ${dark ? 'text-gray-300' : 'text-gray-600'}`}>
              Partner with Open Lens to experience performance-driven SEO strategies
              that deliver sustainable results and long-term success.
            </p>
            <button
              onClick={() => navigate('/contact')}
              className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#e81c7e] px-10 py-5 text-lg font-bold text-white transition-all hover:scale-105 hover:bg-[#d11670] hover:shadow-[0_0_40px_-10px_rgba(232,28,126,0.6)]"
            >
              Start SEO Growth
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </motion.div>
      </section>
    </main>
  );
}