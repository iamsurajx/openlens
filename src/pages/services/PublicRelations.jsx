import { useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  FileText,
  Megaphone,
  MessageSquare,
  Newspaper,
  Radio,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
} from 'lucide-react';

import SEO from '../../components/SEO';

const prServices = [
  {
    title: 'Press Releases',
    desc: 'Create impactful press releases for product launches, company announcements, events, and important updates. We ensure your news reaches the right media channels.',
    icon: Newspaper,
  },
  {
    title: 'Press Conferences',
    desc: 'Plan and manage professional press conferences with clear messaging, media coordination, and seamless communication. We help brands connect with journalists.',
    icon: Users,
  },
  {
    title: 'Media Outreach',
    desc: 'Expand your media presence through targeted outreach strategies. From journalist communication to publication pitching, we help your brand gain valuable coverage.',
    icon: Megaphone,
  },
  {
    title: 'Reputation Building',
    desc: 'Strengthen your brand image with strategic reputation management solutions focused on trust, credibility, and long-term authority in your industry.',
    icon: ShieldCheck,
  },
  {
    title: 'Media Relations',
    desc: 'Develop strong relationships with media houses, journalists, and publications to maintain continuous brand visibility and positive public engagement.',
    icon: Radio,
  },
  {
    title: 'Crisis Management',
    desc: 'Protect your brand during challenging situations with effective crisis communication strategies, rapid response planning, and reputation recovery solutions.',
    icon: ShieldAlert,
  },
];

const outcomes = [
  'Stronger brand credibility',
  'Better media visibility',
  'Positive public reputation',
  'Clear audience communication',
  'Long-term market trust',
];

// Animated SVG Component using Framer Motion
function PrSvg() {
  return (
    <svg viewBox="0 0 620 480" className="w-full max-w-[620px]" aria-hidden="true">
      <defs>
        <linearGradient id="prPink" x1="0" x2="1">
          <stop offset="0%" stopColor="#e81c7e" />
          <stop offset="100%" stopColor="#6b21a8" />
        </linearGradient>
        <linearGradient id="prBlue" x1="0" x2="1">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#2563eb" />
        </linearGradient>
        <linearGradient id="prRose" x1="0" x2="1">
          <stop offset="0%" stopColor="#fb7185" />
          <stop offset="100%" stopColor="#ec4899" />
        </linearGradient>
      </defs>

      {/* Rotating Orbit */}
      <motion.circle 
        animate={{ rotate: 360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        style={{ originX: "310px", originY: "240px" }}
        cx="310" cy="240" r="190" fill="none" stroke="url(#prPink)" strokeWidth="2" strokeDasharray="10 16" opacity="0.45" 
      />

      <rect x="126" y="94" width="368" height="270" rx="34" fill="currentColor" opacity="0.08" />
      <rect x="160" y="130" width="300" height="46" rx="16" fill="currentColor" opacity="0.14" />
      <circle cx="186" cy="153" r="6" fill="#ef4444" />
      <circle cx="208" cy="153" r="6" fill="#f59e0b" />
      <circle cx="230" cy="153" r="6" fill="#22c55e" />

      {/* Floating Megaphone & Soundwaves */}
      <motion.g 
        animate={{ y: [-8, 8, -8], rotate: [-2, 2, -2] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
        transform="translate(220 252)"
      >
        <path d="M-78-28h54l98-42v140l-98-42h-54z" fill="url(#prPink)" />
        <path d="M-22 30l22 70h-44l-20-70z" fill="url(#prRose)" />
        
        {/* Animated Soundwaves */}
        <motion.path 
          animate={{ opacity: [0.3, 1, 0.3], scale: [0.9, 1.1, 0.9] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          d="M90-28c28 18 28 74 0 92" fill="none" stroke="url(#prBlue)" strokeWidth="12" strokeLinecap="round" 
        />
        <motion.path 
          animate={{ opacity: [0.1, 0.7, 0.1], scale: [0.95, 1.15, 0.95] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
          d="M118-58c48 40 48 126 0 166" fill="none" stroke="url(#prBlue)" strokeWidth="9" strokeLinecap="round" 
        />
      </motion.g>

      {/* Floating PR Card */}
      <motion.g 
        animate={{ y: [-5, 5, -5] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        transform="translate(412 246)"
      >
        <rect x="-54" y="-70" width="108" height="140" rx="22" fill="url(#prBlue)" />
        <rect x="-30" y="-38" width="60" height="10" rx="5" fill="white" opacity="0.9" />
        <rect x="-30" y="-12" width="44" height="8" rx="4" fill="white" opacity="0.75" />
        <rect x="-30" y="12" width="58" height="8" rx="4" fill="white" opacity="0.75" />
        <rect x="-30" y="36" width="36" height="8" rx="4" fill="white" opacity="0.75" />
      </motion.g>

      {/* Animated Connection Line */}
      <motion.path 
        animate={{ strokeDashoffset: [520, 0, 520] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        d="M112 356C188 310 240 354 318 280C386 214 428 204 512 126" 
        fill="none" stroke="url(#prPink)" strokeWidth="7" strokeLinecap="round" strokeDasharray="520" 
      />

      {/* Bouncing Badge */}
      <motion.g 
        animate={{ y: [5, -10, 5] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        transform="translate(514 126)"
      >
        <circle r="40" fill="url(#prRose)" />
        <path d="M-15 0l10 11L17-15" fill="none" stroke="white" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      </motion.g>

      {/* Pulsing Dots */}
      <motion.circle animate={{ scale: [1, 1.4, 1], opacity: [1, 0.4, 1] }} transition={{ duration: 2, repeat: Infinity }} cx="94" cy="142" r="7" fill="#22c55e" />
      <motion.circle animate={{ scale: [1, 1.4, 1], opacity: [1, 0.4, 1] }} transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }} cx="530" cy="338" r="8" fill="#f59e0b" />
      <motion.circle animate={{ scale: [1, 1.4, 1], opacity: [1, 0.4, 1] }} transition={{ duration: 2.2, repeat: Infinity, delay: 1 }} cx="316" cy="56" r="6" fill="#38bdf8" />
    </svg>
  );
}

export default function PublicRelations({ dark }) {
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
      className={`min-h-screen overflow-hidden selection:bg-rose-500/30 ${
        dark ? 'bg-[#050811] text-white' : 'bg-slate-50 text-gray-950'
      }`}
    >
      <SEO 
        title="Best PR & Branding Agency | Public Relations Services"
        description="Build a strong brand reputation with our expert Public Relations and branding services. Partner with the top digital marketing company for your growth."
        keywords="branding, PR, digital marketing agency, top digital marketing companies, marketing agency for startups"
      />

      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden">
        {/* Animated Background Glowing Blobs */}
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-rose-500/20 blur-[120px] mix-blend-screen animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-pink-500/20 blur-[150px] mix-blend-screen" style={{ animation: 'pulse 8s infinite alternate' }} />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-14 pt-28 sm:px-6 lg:grid-cols-2 lg:pt-32">
          
          {/* Left Content */}
          <motion.div 
            initial="hidden" 
            animate="visible" 
            variants={staggerContainer} 
            className="z-10"
          >
            <motion.div variants={fadeInUp} className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-black uppercase tracking-[0.2em] shadow-sm border backdrop-blur-md ${dark ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' : 'bg-rose-50 text-rose-600 border-rose-200'}`}>
              <Radio className="h-4 w-4" />
              Public Relations
            </motion.div>

            <motion.h1 variants={fadeInUp} className="mt-6 max-w-3xl text-[clamp(2.5rem,5vw,4.5rem)] font-black leading-[1.1] tracking-tight">
              Build a powerful brand presence with <span className="bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent">strategic PR.</span>
            </motion.h1>

            <motion.p variants={fadeInUp} className={`mt-6 max-w-2xl text-lg leading-relaxed ${dark ? 'text-gray-300' : 'text-gray-600'}`}>
              Build credibility, strengthen media visibility, and create long-term
              trust with public relations solutions designed for modern businesses.
            </motion.p>

            <motion.p variants={fadeInUp} className={`mt-4 max-w-2xl leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
              Our PR services help brands communicate effectively with their
              audience while maintaining a strong and positive reputation in the market.
            </motion.p>

            <motion.div variants={fadeInUp} className="mt-10 flex flex-wrap gap-4">
              <button
                onClick={() => navigate('/contact')}
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#e81c7e] to-pink-600 px-8 py-4 font-bold text-white transition-all hover:scale-105 hover:shadow-[0_0_40px_-10px_rgba(232,28,126,0.5)]"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Start PR Strategy
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </span>
                <div className="absolute inset-0 bg-white/20 translate-y-full transition-transform group-hover:translate-y-0" />
              </button>

              <button
                onClick={() => document.getElementById('pr-services')?.scrollIntoView({ behavior: 'smooth' })}
                className={`rounded-full border px-8 py-4 font-bold transition-all hover:scale-105 ${
                  dark ? 'border-white/20 bg-white/5 hover:bg-white/10 text-white' : 'border-gray-200 bg-white hover:bg-gray-50 hover:shadow-md'
                }`}
              >
                View PR Services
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
            <PrSvg />

            {/* Floating Stat Card 1 */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className={`absolute left-4 top-8 hidden rounded-2xl border px-5 py-4 shadow-2xl backdrop-blur-xl md:block ${dark ? 'border-white/10 bg-white/10 text-white' : 'border-gray-100 bg-white/90 text-gray-900'}`}
            >
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-rose-500/20 text-rose-500">
                  <Newspaper className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider opacity-60">Media Coverage</p>
                  <p className="text-xl font-black">Targeted</p>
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
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider opacity-60">Reputation</p>
                  <p className="text-xl font-black">Protected</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 2. OUTCOMES ROW */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 z-20 relative">
        <div className="grid gap-4 md:grid-cols-5">
          {outcomes.map((item, i) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              key={item}
              className={`rounded-[2rem] border p-6 text-center transition-transform hover:-translate-y-1 ${
                dark ? 'border-white/10 bg-[#0b1020]' : 'border-gray-100 bg-white shadow-lg'
              }`}
            >
              <Sparkles className="mx-auto h-8 w-8 text-rose-500 mb-4" />
              <p className="text-sm font-black leading-tight">{item}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. PR SERVICES GRID */}
      <section id="pr-services" className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 z-20">
        <div className="text-center md:text-left md:max-w-3xl">
          <h2 className="text-[clamp(2rem,4vw,3rem)] font-black leading-tight">
            Public Relations <span className="text-rose-500">services</span> we provide
          </h2>
          <p className={`mt-4 text-lg leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
            From press releases to crisis communication, we help your brand build
            authority, maintain trust, and communicate with clarity.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {prServices.map((item, i) => {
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
                    ? 'border-white/10 bg-[#0a0f1e] hover:border-rose-500/50 hover:shadow-rose-500/10' 
                    : 'border-gray-100 bg-white shadow-sm hover:border-rose-300'
                }`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-rose-500/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative z-10">
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-500 to-pink-500 text-white shadow-lg transition-transform group-hover:scale-110 group-hover:rotate-3">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="text-xl font-black mb-3">{item.title}</h3>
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
            src="https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=1200&q=85"
            alt="Public relations team planning communication strategy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-black/90 via-black/30 to-transparent" />
          <div className="absolute bottom-8 left-8 right-8 text-white">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-rose-400 mb-2">Media strategy</p>
            <h3 className="text-[clamp(1.8rem,3vw,2.5rem)] font-black leading-tight">Clear messaging. Stronger visibility. Trusted reputation.</h3>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
          className={`rounded-[2.5rem] border p-8 sm:p-12 flex flex-col justify-center ${dark ? 'border-white/10 bg-[#0a0f1e]' : 'border-gray-100 bg-white shadow-xl'}`}
        >
          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-500 to-pink-500 text-white shadow-lg">
            <Target className="h-7 w-7" />
          </div>
          <h2 className="text-[clamp(1.8rem,3vw,2.5rem)] font-black leading-tight">
            Strategic communication for long-term authority
          </h2>
          <p className={`mt-6 text-lg leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
            We help businesses communicate effectively, manage media perception,
            build positive audience engagement, and maintain trust in competitive markets.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              'Media coordination',
              'Journalist communication',
              'Publication pitching',
              'Reputation recovery',
            ].map((item, i) => (
              <motion.div 
                initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                key={item} 
                className={`flex items-center gap-3 rounded-2xl p-4 transition-colors hover:scale-[1.02] ${dark ? 'bg-white/5 hover:bg-white/10' : 'bg-gray-50 border hover:bg-white shadow-sm'}`}
              >
                <BadgeCheck className="h-6 w-6 shrink-0 text-[#e81c7e]" />
                <span className="font-bold text-sm">{item}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 5. FINAL CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-32 pt-12 sm:px-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
          className={`relative overflow-hidden rounded-[3rem] border p-10 text-center sm:p-20 ${
            dark ? 'border-rose-500/30 bg-gradient-to-b from-[#0a0f1e] to-[#12050b]' : 'border-rose-200 bg-gradient-to-b from-rose-50 to-white shadow-2xl'
          }`}
        >
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-96 h-96 bg-rose-500/20 blur-[100px] rounded-full pointer-events-none" />
          
          <div className="relative z-10">
            <MessageSquare className="mx-auto h-16 w-16 text-rose-500 mb-8" />
            <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-black leading-tight">
              Ready to strengthen your public image?
            </h2>
            <p className={`mx-auto mt-6 max-w-3xl text-xl leading-relaxed ${dark ? 'text-gray-300' : 'text-gray-600'}`}>
              Let OpenLens build a PR strategy that improves credibility, earns
              media attention, and protects your brand reputation.
            </p>
            <button
              onClick={() => navigate('/contact')}
              className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#e81c7e] px-10 py-5 text-lg font-bold text-white transition-all hover:scale-105 hover:bg-[#d11670] hover:shadow-[0_0_40px_-10px_rgba(232,28,126,0.6)]"
            >
              Plan PR Campaign
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </motion.div>
      </section>
    </main>
  );
}