import { useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  Blocks,
  Code2,
  Database,
  Globe2,
  Headphones,
  Layers3,
  MonitorCog,
  PlugZap,
  Rocket,
  ServerCog,
  Smartphone,
  Users,
  Workflow,
} from 'lucide-react';

import SEO from '../../components/SEO';

const services = [
  {
    title: 'CRM',
    desc: 'Customer management workflows, lead tracking, sales pipelines, and automation systems.',
    icon: Users,
  },
  {
    title: 'ERP',
    desc: 'Operational dashboards, inventory flows, finance modules, and business process systems.',
    icon: Workflow,
  },
  {
    title: 'Website Development',
    desc: 'Responsive websites, landing pages, business sites, CMS builds, and conversion-focused pages.',
    icon: Globe2,
  },
  {
    title: 'App Development',
    desc: 'Android, iOS, hybrid apps, MVPs, admin panels, and scalable product experiences.',
    icon: Smartphone,
  },
  {
    title: 'API & Integration',
    desc: 'Custom APIs, third-party integrations, payments, CRM sync, automation, and data pipelines.',
    icon: PlugZap,
  },
  {
    title: 'Full Stack Development',
    desc: 'Frontend, backend, databases, authentication, deployment, and production architecture.',
    icon: Code2,
  },
  {
    title: 'UI/UX Design',
    desc: 'Wireframes, prototypes, user flows, design systems, and polished interface design.',
    icon: Layers3,
  },
  {
    title: 'Support & Maintenance',
    desc: 'Bug fixes, security updates, monitoring, optimization, backups, and feature improvements.',
    icon: Headphones,
  },
];

const process = [
  {
    n: '01',
    title: 'Discover',
    desc: 'We understand your goals, workflows, users, tech needs, and business operations.',
  },
  {
    n: '02',
    title: 'Design',
    desc: 'We map user journeys, UI/UX systems, dashboards, modules, and product architecture.',
  },
  {
    n: '03',
    title: 'Develop',
    desc: 'We build websites, apps, APIs, CRM/ERP systems, and full-stack products in agile sprints.',
  },
  {
    n: '04',
    title: 'Manage',
    desc: 'We support, maintain, optimize, monitor, and improve the system after launch.',
  },
];

const stack = ['React', 'Next.js', 'Node.js', 'MongoDB', 'REST APIs', 'CMS', 'Cloud', 'Analytics'];

// Animated SVG Component using Framer Motion
function DevelopmentSvg() {
  return (
    <svg viewBox="0 0 620 480" className="w-full max-w-[620px]" aria-hidden="true">
      <defs>
        <linearGradient id="wdPink" x1="0" x2="1">
          <stop offset="0%" stopColor="#e81c7e" />
          <stop offset="100%" stopColor="#6b21a8" />
        </linearGradient>
        <linearGradient id="wdBlue" x1="0" x2="1">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#6366f1" />
        </linearGradient>
        <filter id="wdShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="20" stdDeviation="18" floodOpacity="0.2" />
        </filter>
      </defs>

      {/* Rotating Orbit */}
      <motion.circle 
        animate={{ rotate: 360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        style={{ originX: "310px", originY: "240px" }}
        cx="310" cy="240" r="190" fill="none" stroke="url(#wdPink)" strokeWidth="2" strokeDasharray="10 16" opacity="0.45" 
      />

      <rect x="120" y="86" width="380" height="260" rx="30" fill="currentColor" opacity="0.08" filter="url(#wdShadow)" />
      <rect x="150" y="120" width="320" height="48" rx="16" fill="currentColor" opacity="0.14" />
      <circle cx="176" cy="144" r="6" fill="#ef4444" />
      <circle cx="198" cy="144" r="6" fill="#f59e0b" />
      <circle cx="220" cy="144" r="6" fill="#22c55e" />

      {/* Floating Code Lines */}
      <motion.g 
        animate={{ y: [-5, 5, -5] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <rect x="170" y="204" width="104" height="18" rx="9" fill="url(#wdPink)" />
        <rect x="170" y="238" width="172" height="18" rx="9" fill="currentColor" opacity="0.18" />
        <rect x="170" y="272" width="132" height="18" rx="9" fill="currentColor" opacity="0.18" />
      </motion.g>

      {/* Floating Dashboard Panel */}
      <motion.g 
        animate={{ y: [-8, 8, -8] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
        className="wd-panel"
      >
        <rect x="360" y="204" width="84" height="84" rx="22" fill="url(#wdBlue)" />
        <path d="M384 246h36M402 228v36" stroke="white" strokeWidth="8" strokeLinecap="round" />
      </motion.g>

      {/* Pulsing Nodes */}
      <motion.g 
        animate={{ scale: [1, 1.05, 1], y: [0, -5, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        transform="translate(106 372)"
      >
        <circle r="42" fill="url(#wdPink)" />
        <path d="M-16 4h32M0-16v32" stroke="white" strokeWidth="7" strokeLinecap="round" />
      </motion.g>

      <motion.g 
        animate={{ scale: [1, 1.05, 1], y: [0, 5, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        transform="translate(512 104)"
      >
        <circle r="38" fill="url(#wdBlue)" />
        <path d="M-14-4l10 10L16-16" fill="none" stroke="white" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      </motion.g>

      {/* Animated Connection Line */}
      <motion.path 
        animate={{ strokeDashoffset: [520, 0, 520] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        d="M110 372C202 330 192 178 310 204C420 228 412 104 512 104" 
        fill="none" stroke="url(#wdPink)" strokeWidth="6" strokeLinecap="round" strokeDasharray="520" 
      />

      {/* Pulsing Dots */}
      <motion.circle animate={{ scale: [1, 1.4, 1], opacity: [1, 0.4, 1] }} transition={{ duration: 2, repeat: Infinity }} cx="92" cy="130" r="7" fill="#22c55e" />
      <motion.circle animate={{ scale: [1, 1.4, 1], opacity: [1, 0.4, 1] }} transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }} cx="520" cy="354" r="8" fill="#f59e0b" />
      <motion.circle animate={{ scale: [1, 1.4, 1], opacity: [1, 0.4, 1] }} transition={{ duration: 2.2, repeat: Infinity, delay: 1 }} cx="306" cy="54" r="6" fill="#38bdf8" />
    </svg>
  );
}

export default function WebDevelopment({ dark }) {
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
      className={`min-h-screen overflow-hidden selection:bg-indigo-500/30 ${
        dark ? 'bg-[#050811] text-white' : 'bg-slate-50 text-gray-950'
      }`}
    >
      <SEO
        title="Best Website Development Company | Professional Web Design Services"
        description="Looking for the best website development company near you? We offer custom web app development, WordPress solutions, and professional ecommerce website design."
        keywords="website development company, web development services, wordpress website developer, ecommerce website developer, best website design companies"
      />

      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden">
        {/* Animated Background Glowing Blobs */}
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-indigo-500/20 blur-[120px] mix-blend-screen animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-purple-500/20 blur-[150px] mix-blend-screen" style={{ animation: 'pulse 8s infinite alternate' }} />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-14 pt-28 sm:px-6 lg:grid-cols-2 lg:pt-32">
          
          {/* Left Content */}
          <motion.div 
            initial="hidden" 
            animate="visible" 
            variants={staggerContainer} 
            className="z-10"
          >
            <motion.div variants={fadeInUp} className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-black uppercase tracking-[0.2em] shadow-sm border backdrop-blur-md ${dark ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20' : 'bg-indigo-50 text-indigo-600 border-indigo-200'}`}>
              <Code2 className="h-4 w-4" />
              Software & Web Development
            </motion.div>

            <motion.h1 variants={fadeInUp} className="mt-6 max-w-3xl text-[clamp(2.5rem,5vw,4.5rem)] font-black leading-[1.1] tracking-tight">
              Build smart software. <span className="bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">Manage it without chaos.</span>
            </motion.h1>

            <motion.p variants={fadeInUp} className={`mt-6 max-w-2xl text-lg leading-relaxed ${dark ? 'text-gray-300' : 'text-gray-600'}`}>
              We design, develop, integrate, and maintain modern software systems
              for businesses that need websites, apps, CRM, ERP, APIs, UI/UX, and
              long-term technical support.
            </motion.p>

            <motion.div variants={fadeInUp} className="mt-10 flex flex-wrap gap-4">
              <button
                onClick={() => navigate('/contact')}
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#e81c7e] to-pink-600 px-8 py-4 font-bold text-white transition-all hover:scale-105 hover:shadow-[0_0_40px_-10px_rgba(232,28,126,0.5)]"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Start Project
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </span>
                <div className="absolute inset-0 bg-white/20 translate-y-full transition-transform group-hover:translate-y-0" />
              </button>

              <button
                onClick={() => document.getElementById('development-services')?.scrollIntoView({ behavior: 'smooth' })}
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
            <DevelopmentSvg />

            {/* Floating Stat Card 1 */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className={`absolute left-4 top-8 hidden rounded-2xl border px-5 py-4 shadow-2xl backdrop-blur-xl md:block ${dark ? 'border-white/10 bg-white/10 text-white' : 'border-gray-100 bg-white/90 text-gray-900'}`}
            >
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-500/20 text-indigo-500">
                  <ServerCog className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider opacity-60">System Health</p>
                  <p className="text-xl font-black">Managed</p>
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
                  <Database className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider opacity-60">Architecture</p>
                  <p className="text-xl font-black">Scalable</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* INFINITE MARQUEE */}
        <div className={`relative overflow-hidden border-y py-5 ${dark ? 'border-white/10 bg-white/5' : 'border-black/5 bg-black/[0.02]'}`}>
          <motion.div 
            animate={{ x: ["0%", "-50%"] }} 
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="flex w-max gap-8 px-4"
          >
            {[...stack, ...stack, ...stack, ...stack].map((item, index) => (
              <div
                key={`${item}-${index}`}
                className={`flex items-center gap-3 rounded-full border px-6 py-2.5 text-sm font-bold shadow-sm ${
                  dark ? 'border-white/10 bg-[#0b1020]' : 'border-gray-200 bg-white'
                }`}
              >
                <Blocks className="h-4 w-4 text-indigo-500" />
                {item}
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 2. SERVICES GRID */}
      <section id="development-services" className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 z-20">
        <div className="text-center md:text-left md:max-w-3xl">
          <h2 className="text-[clamp(2rem,4vw,3rem)] font-black leading-tight">
            Software Development & <span className="text-indigo-500">Management</span>
          </h2>
          <p className={`mt-4 text-lg leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
            We combine product thinking, engineering, UI/UX, integrations, and
            post-launch maintenance to create dependable digital systems for your business.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {services.map((item, i) => {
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
                    ? 'border-white/10 bg-[#0a0f1e] hover:border-indigo-500/50 hover:shadow-indigo-500/10' 
                    : 'border-gray-100 bg-white shadow-sm hover:border-indigo-300'
                }`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative z-10">
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 text-white shadow-lg transition-transform group-hover:scale-110 group-hover:rotate-3">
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

      {/* 3. SPLIT FEATURE SECTION */}
      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-12 sm:px-6 lg:grid-cols-2">
        <motion.div 
          initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
          className="relative min-h-[460px] overflow-hidden rounded-[2.5rem] shadow-2xl"
        >
          <img
            src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=85"
            alt="Software development team working on product"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-black/90 via-black/30 to-transparent" />
          <div className="absolute bottom-8 left-8 right-8 text-white">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-indigo-400 mb-2">Product engineering</p>
            <h3 className="text-[clamp(1.8rem,3vw,2.5rem)] font-black leading-tight">From idea to launch-ready software.</h3>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
          className={`rounded-[2.5rem] border p-8 sm:p-12 flex flex-col justify-center ${dark ? 'border-white/10 bg-[#0a0f1e]' : 'border-gray-100 bg-white shadow-xl'}`}
        >
          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 text-white shadow-lg">
            <MonitorCog className="h-7 w-7" />
          </div>
          <h2 className="text-[clamp(1.8rem,3vw,2.5rem)] font-black leading-tight">
            One team for build, integration, and management
          </h2>
          <p className={`mt-6 text-lg leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
            Whether you need a CRM, ERP, website, app, API layer, dashboard,
            e-commerce build, or support team, we create systems that are easy to
            use, easy to scale, and easy to manage after launch.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {['Business workflows', 'Admin dashboards', 'Secure APIs', 'Ongoing support'].map((item, i) => (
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

      {/* 4. PROCESS GRID */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="text-center md:text-left md:max-w-3xl mb-12">
          <h2 className="text-[clamp(2rem,4vw,3rem)] font-black leading-tight">Our development process</h2>
          <p className={`mt-4 text-lg leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
            A clear process helps your product move from planning to launch with
            fewer surprises and stronger quality control.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {process.map((item, i) => (
            <motion.article
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}
              key={item.n}
              className={`relative overflow-hidden rounded-[2.5rem] border p-8 transition-all hover:-translate-y-2 ${
                dark ? 'border-white/10 bg-[#0a0f1e]' : 'border-gray-100 bg-white shadow-xl'
              }`}
            >
              {/* Large Background Number */}
              <div className="absolute -right-4 -top-6 text-[8rem] font-black opacity-5 select-none pointer-events-none">
                {item.n}
              </div>
              
              <p className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500 mb-6">
                {item.n}
              </p>
              <h3 className="text-2xl font-black mb-4">{item.title}</h3>
              <p className={`text-base leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-600'}`}>
                {item.desc}
              </p>
            </motion.article>
          ))}
        </div>
      </section>

      {/* 5. FINAL CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-32 pt-12 sm:px-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
          className={`relative overflow-hidden rounded-[3rem] border p-10 text-center sm:p-20 ${
            dark ? 'border-indigo-500/30 bg-gradient-to-b from-[#0a0f1e] to-[#050614]' : 'border-indigo-200 bg-gradient-to-b from-indigo-50 to-white shadow-2xl'
          }`}
        >
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-96 h-96 bg-indigo-500/20 blur-[100px] rounded-full pointer-events-none" />
          
          <div className="relative z-10">
            <Rocket className="mx-auto h-16 w-16 text-indigo-500 mb-8" />
            <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-black leading-tight">
              Ready to build your software system?
            </h2>
            <p className={`mx-auto mt-6 max-w-3xl text-xl leading-relaxed ${dark ? 'text-gray-300' : 'text-gray-600'}`}>
              We can help you plan, design, develop, launch, and maintain the right
              digital product for your business.
            </p>
            <button
              onClick={() => navigate('/contact')}
              className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#e81c7e] px-10 py-5 text-lg font-bold text-white transition-all hover:scale-105 hover:bg-[#d11670] hover:shadow-[0_0_40px_-10px_rgba(232,28,126,0.6)]"
            >
              Get Free Consultation
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </motion.div>
      </section>
    </main>
  );
}