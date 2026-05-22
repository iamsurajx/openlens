import { useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Eye,
  LineChart,
  MessageSquareText,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  Users,
} from 'lucide-react';

import SEO from '../../components/SEO';

const reviewServices = [
  {
    title: 'Customer Feedback Management',
    desc: 'Collect, organize, and publish customer feedback seamlessly across digital platforms. We help businesses understand customer experiences and improve engagement.',
    icon: MessageSquareText,
  },
  {
    title: 'Ratings & Testimonials',
    desc: 'Showcase authentic customer reviews and testimonials that enhance your brand reputation, increase customer confidence, and improve conversion rates.',
    icon: Star,
  },
  {
    title: 'Verified Review Acquisition',
    desc: 'Generate genuine reviews from real customers through ethical and verified review collection strategies that build authenticity and trust.',
    icon: BadgeCheck,
  },
  {
    title: 'Monitoring & Performance',
    desc: 'Track customer sentiment, monitor online reviews, and generate detailed reports to identify improvement areas and enhance service quality.',
    icon: BarChart3,
  },
];

const whyChoose = [
  'Improve online credibility and trust',
  'Increase customer engagement',
  'Boost product and service reputation',
  'Strengthen brand visibility',
  'Drive higher sales conversions',
  'Gain valuable customer insights',
];

const stats = [
  { value: 'Trust', label: 'Build credibility with authentic reviews' },
  { value: 'Track', label: 'Monitor customer sentiment and reputation' },
  { value: 'Grow', label: 'Turn feedback into improved conversions' },
];

// Animated SVG Component using Framer Motion
function ReviewSvg() {
  return (
    <svg viewBox="0 0 620 480" className="w-full max-w-[620px]" aria-hidden="true">
      <defs>
        <linearGradient id="rvAmber" x1="0" x2="1">
          <stop offset="0%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#f97316" />
        </linearGradient>
        <linearGradient id="rvPink" x1="0" x2="1">
          <stop offset="0%" stopColor="#e81c7e" />
          <stop offset="100%" stopColor="#6b21a8" />
        </linearGradient>
        <linearGradient id="rvGreen" x1="0" x2="1">
          <stop offset="0%" stopColor="#22c55e" />
          <stop offset="100%" stopColor="#14b8a6" />
        </linearGradient>
      </defs>

      {/* Rotating Orbit */}
      <motion.circle 
        animate={{ rotate: 360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        style={{ originX: "310px", originY: "240px" }}
        cx="310" cy="240" r="190" fill="none" stroke="url(#rvAmber)" strokeWidth="2" strokeDasharray="10 16" opacity="0.45" 
      />

      <rect x="126" y="92" width="368" height="280" rx="34" fill="currentColor" opacity="0.08" />
      <rect x="160" y="128" width="300" height="52" rx="18" fill="currentColor" opacity="0.14" />
      <circle cx="186" cy="154" r="6" fill="#ef4444" />
      <circle cx="208" cy="154" r="6" fill="#f59e0b" />
      <circle cx="230" cy="154" r="6" fill="#22c55e" />

      {/* Floating Review Card */}
      <motion.g 
        animate={{ y: [-8, 8, -8] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
        transform="translate(196 246)"
      >
        <rect x="-78" y="-54" width="156" height="108" rx="24" fill="url(#rvAmber)" />
        <path d="M-42-14h84M-42 12h56M-42 36h36" stroke="white" strokeWidth="8" strokeLinecap="round" opacity="0.9" />
        <path d="M-42-34l8 16 18 3-13 13 3 18-16-8-16 8 3-18-13-13 18-3z" fill="white" />
      </motion.g>

      {/* Floating Stars */}
      <motion.g 
        animate={{ y: [-5, 5, -5] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
        transform="translate(410 220)"
      >
        {[0, 34, 68].map((x, i) => (
          <motion.path
            key={x}
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
            d={`M${x}-28l8 16 18 3-13 13 3 18-16-8-16 8 3-18-13-13 18-3z`}
            fill="url(#rvPink)"
          />
        ))}
      </motion.g>

      {/* Floating Chart */}
      <motion.g 
        animate={{ y: [-6, 6, -6] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
        transform="translate(398 304)"
      >
        <rect x="-42" y="-28" width="22" height="54" rx="8" fill="url(#rvGreen)" />
        <rect x="-8" y="-56" width="22" height="82" rx="8" fill="url(#rvPink)" />
        <rect x="26" y="-82" width="22" height="108" rx="8" fill="url(#rvAmber)" />
      </motion.g>

      {/* Animated Connection Line */}
      <motion.path 
        animate={{ strokeDashoffset: [520, 0, 520] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        d="M110 354C194 312 244 360 320 278C388 204 430 210 512 130" 
        fill="none" stroke="url(#rvPink)" strokeWidth="7" strokeLinecap="round" strokeDasharray="520" 
      />

      {/* Bouncing Badge */}
      <motion.g 
        animate={{ y: [5, -10, 5] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        transform="translate(512 130)"
      >
        <circle r="40" fill="url(#rvGreen)" />
        <path d="M-15 0l10 11L17-15" fill="none" stroke="white" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      </motion.g>

      {/* Pulsing Dots */}
      <motion.circle animate={{ scale: [1, 1.4, 1], opacity: [1, 0.4, 1] }} transition={{ duration: 2, repeat: Infinity }} cx="92" cy="142" r="7" fill="#22c55e" />
      <motion.circle animate={{ scale: [1, 1.4, 1], opacity: [1, 0.4, 1] }} transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }} cx="530" cy="340" r="8" fill="#f59e0b" />
      <motion.circle animate={{ scale: [1, 1.4, 1], opacity: [1, 0.4, 1] }} transition={{ duration: 2.2, repeat: Infinity, delay: 1 }} cx="316" cy="56" r="6" fill="#38bdf8" />
    </svg>
  );
}

export default function ReviewServices({ dark }) {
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
      className={`min-h-screen overflow-hidden selection:bg-amber-500/30 ${
        dark ? 'bg-[#050811] text-white' : 'bg-slate-50 text-gray-950'
      }`}
    >
      <SEO 
        title="Online Review Management | Digital Marketing Services"
        description="Enhance your online reputation and build customer trust. Let the best digital marketing agency handle your review management and brand presence."
        keywords="digital marketing services for small business, digital marketing agency for small business, marketing agency for startups"
      />

      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden">
        {/* Animated Background Glowing Blobs */}
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-amber-500/20 blur-[120px] mix-blend-screen animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-orange-500/20 blur-[150px] mix-blend-screen" style={{ animation: 'pulse 8s infinite alternate' }} />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-14 pt-28 sm:px-6 lg:grid-cols-2 lg:pt-32">
          
          {/* Left Content */}
          <motion.div 
            initial="hidden" 
            animate="visible" 
            variants={staggerContainer} 
            className="z-10"
          >
            <motion.div variants={fadeInUp} className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-black uppercase tracking-[0.2em] shadow-sm border backdrop-blur-md ${dark ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' : 'bg-amber-50 text-amber-600 border-amber-200'}`}>
              <Star className="h-4 w-4" />
              Review & Reputation
            </motion.div>

            <motion.h1 variants={fadeInUp} className="mt-6 max-w-3xl text-[clamp(2.5rem,5vw,4.5rem)] font-black leading-[1.1] tracking-tight">
              Build trust and turn feedback into <span className="bg-gradient-to-r from-amber-500 to-orange-400 bg-clip-text text-transparent">growth.</span>
            </motion.h1>

            <motion.p variants={fadeInUp} className={`mt-6 max-w-2xl text-lg leading-relaxed ${dark ? 'text-gray-300' : 'text-gray-600'}`}>
              Strengthen credibility and turn customer feedback
              into business growth with professional review and reputation
              management solutions.
            </motion.p>

            <motion.p variants={fadeInUp} className={`mt-4 max-w-2xl leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
              We help businesses collect authentic reviews, showcase testimonials,
              monitor sentiment, and improve service quality through actionable reporting.
            </motion.p>

            <motion.div variants={fadeInUp} className="mt-10 flex flex-wrap gap-4">
              <button
                onClick={() => navigate('/contact')}
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#e81c7e] to-pink-600 px-8 py-4 font-bold text-white transition-all hover:scale-105 hover:shadow-[0_0_40px_-10px_rgba(232,28,126,0.5)]"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Improve Reputation
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </span>
                <div className="absolute inset-0 bg-white/20 translate-y-full transition-transform group-hover:translate-y-0" />
              </button>

              <button
                onClick={() => document.getElementById('review-services')?.scrollIntoView({ behavior: 'smooth' })}
                className={`rounded-full border px-8 py-4 font-bold transition-all hover:scale-105 ${
                  dark ? 'border-white/20 bg-white/5 hover:bg-white/10 text-white' : 'border-gray-200 bg-white hover:bg-gray-50 hover:shadow-md'
                }`}
              >
                View Services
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
            <ReviewSvg />

            {/* Floating Stat Card 1 */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className={`absolute left-4 top-8 hidden rounded-2xl border px-5 py-4 shadow-2xl backdrop-blur-xl md:block ${dark ? 'border-white/10 bg-white/10 text-white' : 'border-gray-100 bg-white/90 text-gray-900'}`}
            >
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-500/20 text-amber-500">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider opacity-60">Credibility</p>
                  <p className="text-xl font-black">Stronger</p>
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
                  <p className="text-xs font-bold uppercase tracking-wider opacity-60">Conversions</p>
                  <p className="text-xl font-black">Higher</p>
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
                dark ? 'border-white/10 bg-gradient-to-b from-[#0b1020] to-[#050811]' : 'border-amber-100 bg-gradient-to-b from-amber-50/50 to-white shadow-lg'
              }`}
            >
              <p className="text-5xl font-black text-amber-500">{item.value}</p>
              <p className={`mt-3 text-sm font-bold uppercase tracking-wider ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. REVIEW SERVICES GRID */}
      <section id="review-services" className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 z-20">
        <div className="text-center md:text-left md:max-w-3xl">
          <h2 className="text-[clamp(2rem,4vw,3rem)] font-black leading-tight">
            Review and <span className="text-amber-500">reputation management</span>
          </h2>
          <p className={`mt-4 text-lg leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
            We help your business collect, organize, publish, monitor, and learn
            from customer feedback across digital platforms.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {reviewServices.map((item, i) => {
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
                    ? 'border-white/10 bg-[#0a0f1e] hover:border-amber-500/50 hover:shadow-amber-500/10' 
                    : 'border-gray-100 bg-white shadow-sm hover:border-amber-300'
                }`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative z-10">
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 text-white shadow-lg transition-transform group-hover:scale-110 group-hover:rotate-3">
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
            src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=85"
            alt="Review and reputation management dashboard"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-black/90 via-black/30 to-transparent" />
          <div className="absolute bottom-8 left-8 right-8 text-white">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-400 mb-2">Customer Voice</p>
            <h3 className="text-[clamp(1.8rem,3vw,2.5rem)] font-black leading-tight">Real feedback, better trust, stronger decisions.</h3>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
          className={`rounded-[2.5rem] border p-8 sm:p-12 flex flex-col justify-center ${dark ? 'border-white/10 bg-[#0a0f1e]' : 'border-gray-100 bg-white shadow-xl'}`}
        >
          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 text-white shadow-lg">
            <Target className="h-7 w-7" />
          </div>
          <h2 className="text-[clamp(1.8rem,3vw,2.5rem)] font-black leading-tight">
            Why choose our review services?
          </h2>
          <p className={`mt-6 text-lg leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
            Reviews influence buying decisions, brand trust, and product
            perception. We help you turn customer voice into credibility,
            engagement, and measurable growth.
          </p>

          <div className="mt-8 grid gap-4">
            {whyChoose.map((item, i) => (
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

      {/* 5. THREE CARDS SECTION */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-3">
          {[
            {
              title: 'Monitor Sentiment',
              desc: 'Track customer reviews and understand how people feel about your brand.',
              icon: Search,
            },
            {
              title: 'Improve Service Quality',
              desc: 'Use review insights to identify gaps and improve the customer experience.',
              icon: TrendingUp,
            },
            {
              title: 'Boost Sales Conversions',
              desc: 'Showcase trust signals that help new customers choose your business confidently.',
              icon: Eye,
            },
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.article
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}
                key={item.title}
                className={`rounded-[2.5rem] border p-8 transition-all hover:-translate-y-1 ${
                  dark ? 'border-white/10 bg-white/5' : 'border-gray-100 bg-white shadow-lg'
                }`}
              >
                <Icon className="h-12 w-12 text-amber-500 mb-6" />
                <h3 className="text-2xl font-black mb-3">{item.title}</h3>
                <p className={`text-sm leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
                  {item.desc}
                </p>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* 6. FINAL CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-32 pt-12 sm:px-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
          className={`relative overflow-hidden rounded-[3rem] border p-10 text-center sm:p-20 ${
            dark ? 'border-amber-500/30 bg-gradient-to-b from-[#0a0f1e] to-[#0d0700]' : 'border-amber-200 bg-gradient-to-b from-amber-50 to-white shadow-2xl'
          }`}
        >
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-96 h-96 bg-amber-500/20 blur-[100px] rounded-full pointer-events-none" />
          
          <div className="relative z-10">
            <Sparkles className="mx-auto h-16 w-16 text-amber-500 mb-8" />
            <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-black leading-tight">
              Ready to turn customer feedback into growth?
            </h2>
            <p className={`mx-auto mt-6 max-w-3xl text-xl leading-relaxed ${dark ? 'text-gray-300' : 'text-gray-600'}`}>
              Let OpenLens help you build trust, improve customer confidence, and
              strengthen your online reputation.
            </p>
            <button
              onClick={() => navigate('/contact')}
              className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#e81c7e] px-10 py-5 text-lg font-bold text-white transition-all hover:scale-105 hover:bg-[#d11670] hover:shadow-[0_0_40px_-10px_rgba(232,28,126,0.6)]"
            >
              Start Reputation Growth
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </motion.div>
      </section>
    </main>
  );
}