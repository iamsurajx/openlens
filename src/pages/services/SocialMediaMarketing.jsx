import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  CalendarDays,
  Hash,
  Image as ImageIcon, // Renamed to avoid HTML conflict
  Megaphone,
  MessageCircle,
  Paintbrush,
  Share2,
  Target,
  Users,
  Video,
  Zap,
  Sparkles
} from 'lucide-react';

import SEO from '../../components/SEO';

const platforms = [
  { title: 'Facebook Ads', desc: 'Awareness, traffic, retargeting, and lead generation campaigns.', icon: Share2 },
  { title: 'Instagram Ads', desc: 'Reels, stories, feed ads, creators, and visual-first growth.', icon: ImageIcon },
  { title: 'LinkedIn Ads', desc: 'B2B campaigns for founders, teams, and decision-makers.', icon: Users },
  { title: 'Twitter Ads', desc: 'Conversation-led visibility and campaign amplification.', icon: MessageCircle },
  { title: 'YouTube SEO', desc: 'Video optimization, channel growth, and paid video campaigns.', icon: Video },
];

const benefits = [
  {
    title: 'Dedicated Resource',
    desc: 'An experienced social media manager dedicated to your business.',
    icon: Users,
  },
  {
    title: 'Customized Design',
    desc: 'Custom graphic design to showcase your brand or products.',
    icon: Paintbrush,
  },
  {
    title: 'Daily Posts',
    desc: 'Daily posts from Monday to Sunday, optimized for best engagement.',
    icon: CalendarDays,
  },
  {
    title: 'In-depth Understanding',
    desc: 'In-depth understanding of your business to produce relevant content.',
    icon: Target,
  },
  {
    title: 'Tailored Hashtags',
    desc: 'Tailored hashtags to increase post discovery on social media.',
    icon: Hash,
  },
];

const stats = [
  { value: '5+', label: 'Social platforms managed' },
  { value: '7 days', label: 'Content calendar coverage' },
  { value: 'B2B/B2C', label: 'Growth strategy support' },
];

// Animated SVG Component using Framer Motion
function SocialSvg() {
  return (
    <svg viewBox="0 0 560 460" className="w-full max-w-[520px]" aria-hidden="true">
      <defs>
        <linearGradient id="smPink" x1="0" x2="1">
          <stop offset="0%" stopColor="#e81c7e" />
          <stop offset="100%" stopColor="#6b21a8" />
        </linearGradient>
        <linearGradient id="smBlue" x1="0" x2="1">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#2563eb" />
        </linearGradient>
      </defs>

      {/* Rotating Orbit */}
      <motion.circle 
        animate={{ rotate: 360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        style={{ originX: "280px", originY: "230px" }}
        cx="280" cy="230" r="168" fill="none" stroke="url(#smPink)" strokeWidth="2" strokeDasharray="10 16" opacity="0.5" 
      />
      
      {/* Phone Frame */}
      <rect x="150" y="78" width="260" height="330" rx="38" fill="currentColor" opacity="0.08" />
      <rect x="176" y="112" width="208" height="252" rx="28" fill="currentColor" opacity="0.12" />
      <rect x="200" y="142" width="160" height="16" rx="8" fill="currentColor" opacity="0.22" />
      <rect x="200" y="176" width="118" height="12" rx="6" fill="currentColor" opacity="0.18" />

      {/* Floating Post Image */}
      <motion.g 
        animate={{ y: [-8, 8, -8] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <rect x="200" y="218" width="160" height="94" rx="20" fill="url(#smBlue)" opacity="0.95" />
        <circle cx="230" cy="250" r="14" fill="white" opacity="0.9" />
        <path d="M214 292L250 262L276 284L300 258L346 292Z" fill="white" opacity="0.85" />
      </motion.g>

      {/* Floating Reactions */}
      <motion.g 
        animate={{ y: [-12, 5, -12], scale: [1, 1.05, 1] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
        transform="translate(96 146)"
      >
        <circle r="42" fill="url(#smPink)" />
        <path d="M-14 4h11v22h-11zM3 24h19c6 0 8-4 9-9l3-15c1-5-2-9-7-9H15l2-10c1-5-5-8-8-4L-1-9v31c1 1 2 2 4 2z" fill="white" />
      </motion.g>

      <motion.g 
        animate={{ y: [5, -10, 5], scale: [1, 1.05, 1] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
        transform="translate(442 138)"
      >
        <circle r="40" fill="url(#smBlue)" />
        <path d="M-18-10h36a8 8 0 018 8v14a8 8 0 01-8 8H0l-16 12v-12h-2a8 8 0 01-8-8V-2a8 8 0 018-8z" fill="white" />
      </motion.g>

      <motion.g 
        animate={{ y: [-5, 8, -5], scale: [1, 1.05, 1] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        transform="translate(448 310)"
      >
        <circle r="44" fill="url(#smPink)" />
        <path d="M-10-16l30 16-30 16z" fill="white" />
      </motion.g>

      {/* Pulsing Dots */}
      <motion.circle animate={{ scale: [1, 1.5, 1], opacity: [1, 0.4, 1] }} transition={{ duration: 2, repeat: Infinity }} cx="106" cy="318" r="7" fill="#22c55e" />
      <motion.circle animate={{ scale: [1, 1.5, 1], opacity: [1, 0.4, 1] }} transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }} cx="468" cy="72" r="7" fill="#f59e0b" />
      <motion.circle animate={{ scale: [1, 1.5, 1], opacity: [1, 0.4, 1] }} transition={{ duration: 2.2, repeat: Infinity, delay: 1 }} cx="286" cy="48" r="6" fill="#38bdf8" />
    </svg>
  );
}

export default function SocialMediaMarketing({ dark }) {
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
    <>
      <SEO
        title="Social Media Marketing Agency for Small Business"
        description="Boost your brand presence with the best social media marketing agency for small business and startups. We handle Meta Ads, branding, and content."
        keywords="social media marketing agency for small business, marketing agency for startups, digital marketing services for small business, digital marketing agency near me"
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
          <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-blue-500/20 blur-[150px] mix-blend-screen" style={{ animation: 'pulse 8s infinite alternate' }} />

          <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-14 pt-28 sm:px-6 lg:grid-cols-2 lg:pt-32">
            
            {/* Left Content */}
            <motion.div 
              initial="hidden" 
              animate="visible" 
              variants={staggerContainer} 
              className="z-10"
            >
              <motion.div variants={fadeInUp} className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-black uppercase tracking-[0.2em] shadow-sm border backdrop-blur-md ${dark ? 'bg-[#e81c7e]/10 text-pink-400 border-[#e81c7e]/20' : 'bg-pink-50 text-[#e81c7e] border-pink-200'}`}>
                <Share2 className="h-4 w-4" />
                Social Media Marketing
              </motion.div>

              <motion.h1 variants={fadeInUp} className="mt-6 max-w-3xl text-[clamp(2.5rem,5vw,4.5rem)] font-black leading-[1.1] tracking-tight">
                Build a brand people <span className="bg-gradient-to-r from-[#e81c7e] to-purple-500 bg-clip-text text-transparent">follow, trust, and buy from.</span>
              </motion.h1>

              <motion.p variants={fadeInUp} className={`mt-6 max-w-2xl text-lg leading-relaxed ${dark ? 'text-gray-300' : 'text-gray-600'}`}>
                Harness the full potential of social media marketing to elevate
                your brand, business, or service and transform your online presence.
              </motion.p>

              <motion.p variants={fadeInUp} className={`mt-4 max-w-2xl leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
                We craft customized, data-backed social media strategies for
                businesses of all sizes, ensuring maximum engagement, visibility,
                and growth.
              </motion.p>

              <motion.div variants={fadeInUp} className="mt-10 flex flex-wrap gap-4">
                <button
                  onClick={() => navigate('/contact')}
                  className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#e81c7e] to-pink-600 px-8 py-4 font-bold text-white transition-all hover:scale-105 hover:shadow-[0_0_40px_-10px_rgba(232,28,126,0.5)]"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Start Social Growth
                    <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </span>
                  <div className="absolute inset-0 bg-white/20 translate-y-full transition-transform group-hover:translate-y-0" />
                </button>

                <button
                  onClick={() => document.getElementById('why-social')?.scrollIntoView({ behavior: 'smooth' })}
                  className={`rounded-full border px-8 py-4 font-bold transition-all hover:scale-105 ${
                    dark ? 'border-white/20 bg-white/5 hover:bg-white/10 text-white' : 'border-gray-200 bg-white hover:bg-gray-50 hover:shadow-md'
                  }`}
                >
                  Why It Matters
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
              <SocialSvg />

              {/* Floating Stat Card 1 */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className={`absolute left-4 top-10 hidden rounded-2xl border px-5 py-4 shadow-2xl backdrop-blur-xl md:block ${dark ? 'border-white/10 bg-white/10 text-white' : 'border-gray-100 bg-white/90 text-gray-900'}`}
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e81c7e]/20 text-[#e81c7e]">
                    <BarChart3 className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider opacity-60">Engagement</p>
                    <p className="text-xl font-black">+148%</p>
                  </div>
                </div>
              </motion.div>

              {/* Floating Stat Card 2 */}
              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className={`absolute bottom-12 right-4 hidden rounded-2xl border px-5 py-4 shadow-2xl backdrop-blur-xl md:block ${dark ? 'border-white/10 bg-white/10 text-white' : 'border-gray-100 bg-white/90 text-gray-900'}`}
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-500">
                    <BadgeCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider opacity-60">Content Plan</p>
                    <p className="text-xl font-black">Daily</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* INFINITE MARQUEE */}
          <div className={`relative overflow-hidden border-y py-5 ${dark ? 'border-white/10 bg-white/5' : 'border-black/5 bg-black/[0.02]'}`}>
            <motion.div 
              animate={{ x: [0, -1035] }} // Adjust width based on your content if it jumps
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="flex w-max gap-6 px-4"
            >
              {[...platforms, ...platforms, ...platforms].map((item, index) => (
                <div
                  key={`${item.title}-${index}`}
                  className={`flex items-center gap-3 rounded-full border px-6 py-2.5 text-sm font-bold shadow-sm ${
                    dark ? 'border-white/10 bg-[#0b1020]' : 'border-gray-200 bg-white'
                  }`}
                >
                  <Share2 className="h-4 w-4 text-[#e81c7e]" />
                  {item.title}
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* 2. SERVICES INTRO SECTION */}
        <section className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] items-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
            <motion.h2 variants={fadeInUp} className="text-[clamp(2rem,4vw,3rem)] font-black leading-tight">
              Services we provide for <span className="text-[#e81c7e]">social media marketing</span>
            </motion.h2>

            <motion.p variants={fadeInUp} className={`mt-6 text-lg leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
              From paid campaigns to organic content strategy, we help brands create
              platform-specific growth systems that increase visibility, engagement,
              traffic, and conversions.
            </motion.p>

            <motion.p variants={fadeInUp} className={`mt-4 text-lg leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
              Our services support every stage of your digital
              journey, from brand awareness and community building to lead generation,
              customer trust, and measurable business growth.
            </motion.p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} 
            whileInView={{ opacity: 1, scale: 1 }} 
            viewport={{ once: true }} 
            transition={{ duration: 0.8 }}
            className="relative min-h-[400px] overflow-hidden rounded-[2.5rem] shadow-2xl"
          >
            <img
              src="https://images.unsplash.com/photo-1611162616475-46b635cb6868?auto=format&fit=crop&w=1200&q=85"
              alt="Social media content planning dashboard"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-black/30 to-transparent" />
            <div className={`absolute bottom-6 left-6 right-6 rounded-2xl p-6 shadow-xl backdrop-blur-md border ${dark ? 'bg-black/60 border-white/10' : 'bg-white/90 border-white text-gray-900'}`}>
              <p className="text-sm font-bold uppercase tracking-wider text-[#e81c7e]">Platform-first growth</p>
              <p className={`mt-2 text-2xl font-black ${dark ? 'text-white' : 'text-gray-900'}`}>Content, ads, analytics, and audience learning in one system.</p>
            </div>
          </motion.div>
        </section>

        {/* 3. PLATFORMS GRID */}
        <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
            {platforms.map((item, i) => {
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
                      : 'border-gray-100 bg-white shadow-sm hover:border-pink-200'
                  }`}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-[#e81c7e]/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="relative z-10">
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#e81c7e] to-[#6b21a8] text-white shadow-lg transition-transform group-hover:scale-110 group-hover:rotate-3">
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

        {/* 4. STATS SECTION */}
        <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
          <div className="grid gap-6 lg:grid-cols-3">
            {stats.map((item, i) => (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                key={item.label}
                className={`rounded-[2rem] border p-8 text-center ${
                  dark ? 'border-white/10 bg-gradient-to-b from-[#0b1020] to-[#050811]' : 'border-pink-100 bg-gradient-to-b from-pink-50/50 to-white shadow-lg'
                }`}
              >
                <p className="text-5xl font-black text-[#e81c7e]">{item.value}</p>
                <p className={`mt-3 text-sm font-bold uppercase tracking-wider ${dark ? 'text-gray-400' : 'text-gray-500'}`}>{item.label}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 5. BRANDING BENTO GRID */}
        <section className="mx-auto grid max-w-7xl gap-6 px-4 pb-20 sm:px-6 lg:grid-cols-2">
          {/* Box 1 */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            className={`flex flex-col justify-center rounded-[2.5rem] border p-8 sm:p-12 ${dark ? 'border-white/10 bg-[#0a0f1e]' : 'border-gray-100 bg-white shadow-xl'}`}
          >
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#e81c7e] to-pink-500 text-white shadow-lg">
              <Megaphone className="h-7 w-7" />
            </div>
            <h2 className="text-[clamp(1.8rem,3vw,2.5rem)] font-black leading-tight">
              We are a creative social media agency
            </h2>
            <p className={`mt-6 text-lg leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
              As a trusted social media agency, we deliver high-quality, result-driven solutions. We help your business stand out with measurable strategies and consistent creative output.
            </p>
          </motion.div>

          {/* Box 2 (Image) */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            className="relative min-h-[400px] overflow-hidden rounded-[2.5rem]"
          >
            <img
              src="https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1200&q=85"
              alt="Creative team planning social media strategy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
            <div className="absolute bottom-8 left-8 right-8 text-white">
              <Sparkles className="h-8 w-8 text-pink-400 mb-4" />
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-pink-300">Creative + Data</p>
              <h3 className="mt-2 text-3xl font-black leading-tight">Strategy that looks good and performs.</h3>
            </div>
          </motion.div>

          {/* Box 3 */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className={`rounded-[2.5rem] border p-8 sm:p-12 ${dark ? 'border-white/10 bg-[#0a0f1e]' : 'border-gray-100 bg-white shadow-xl'}`}
          >
            <BarChart3 className="h-10 w-10 text-[#e81c7e] mb-6" />
            <h2 className="text-2xl font-black leading-tight mb-4">
              Great brands are built through social media
            </h2>
            <p className={`leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
              Consumers discover new businesses through social platforms and evaluate them online before making direct contact. Don't let your brand fall behind.
            </p>
          </motion.div>

          {/* Box 4 */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
            className={`rounded-[2.5rem] border p-8 sm:p-12 ${dark ? 'border-white/10 bg-[#0a0f1e]' : 'border-gray-100 bg-white shadow-xl'}`}
          >
            <Target className="h-10 w-10 text-[#e81c7e] mb-6" />
            <h2 className="text-2xl font-black leading-tight mb-4">
              Organic management + Paid ads
            </h2>
            <p className={`leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
              We deliver comprehensive strategies for B2C and B2B clients: audience-centric content, optimized ad performance, and data-driven insights that improve ROI.
            </p>
          </motion.div>
        </section>

        {/* 6. WHY SOCIAL HIGHLIGHT */}
        <section id="why-social" className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
            className={`relative overflow-hidden rounded-[3rem] border p-10 text-center sm:p-16 ${
              dark ? 'border-[#e81c7e]/30 bg-gradient-to-b from-[#0a0f1e] to-[#12050b]' : 'border-pink-200 bg-gradient-to-b from-pink-50 to-white shadow-2xl'
            }`}
          >
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-96 h-96 bg-[#e81c7e]/20 blur-[100px] rounded-full pointer-events-none" />
            
            <div className="relative z-10">
              <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#e81c7e] to-pink-500 text-white shadow-xl">
                <Zap className="h-10 w-10" />
              </div>
              <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-black leading-tight">
                Why Social Media Marketing Matters
              </h2>
              <p className={`mx-auto mt-6 max-w-3xl text-xl leading-relaxed ${dark ? 'text-gray-300' : 'text-gray-600'}`}>
                It guides users through the customer journey from awareness to conversion, builds credibility, and generates high-intent leads.
              </p>
            </div>
          </motion.div>
        </section>

        {/* 7. BENEFITS GRID */}
        <section className="mx-auto max-w-7xl px-4 pb-32 sm:px-6">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <h2 className="text-[clamp(2rem,4vw,3rem)] font-black leading-tight">
              What you get with our service
            </h2>
            <p className={`mt-4 text-lg leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
              Social media marketing is not just an option but a necessity for businesses aiming to grow, compete, and thrive.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
            {benefits.map((item, i) => {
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
                      : 'border-gray-100 bg-white shadow-sm hover:border-pink-200'
                  }`}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-[#e81c7e]/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="relative z-10">
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e81c7e]/10 text-[#e81c7e] transition-transform group-hover:scale-110">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-black text-lg mb-2">{item.title}</h3>
                    <p className={`text-sm leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
                      {item.desc}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </section>
      </main>
    </>
  );
}

