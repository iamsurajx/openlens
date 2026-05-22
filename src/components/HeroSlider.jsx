import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';


const slides = [
  {
    img: 'https://images.pexels.com/photos/6476785/pexels-photo-6476785.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=2',
    pos: 'center',
    title: ['Digital', 'Marketing.'],
    color: 'text-emerald-400',
    grad: 'from-emerald-400 to-teal-600',
    sub: 'Data-Driven SEO, Paid Ads & High-Converting Campaigns.'
  },
  {
    img: 'https://images.pexels.com/photos/7681835/pexels-photo-7681835.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=2',
    pos: 'center',
    title: ['Complete', 'Tech Support.'],
    color: 'text-cyan-400',
    grad: 'from-cyan-400 to-blue-600',
    sub: '24/7 IT Infrastructure, Cloud Management & Enterprise Solutions.'
  },
  {
    img: 'https://images.pexels.com/photos/3861951/pexels-photo-3861951.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=2',
    pos: 'center 30%',
    title: ['Web & App', 'Development.'],
    color: 'text-pink-500',
    grad: 'from-pink-500 to-rose-600',
    sub: 'Next-Gen Mobile Apps & Scalable Web Architectures.'
  },
  {
    img: 'https://images.pexels.com/photos/533446/pexels-photo-533446.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=2',
    pos: 'center 20%',
    title: ['Social Media', 'Management.'],
    color: 'text-blue-400',
    grad: 'from-blue-400 to-indigo-600',
    sub: 'Viral Strategies, Community Growth & Influencer Partnerships.'
  },
  {
    img: 'https://images.pexels.com/photos/8638300/pexels-photo-8638300.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=2',
    pos: 'center 25%',
    title: ['Public', 'Relations.'],
    color: 'text-purple-400',
    grad: 'from-purple-400 to-violet-700',
    sub: 'Strategic Communications, Media Placement & Brand Reputation.'
  },
  {
    img: 'https://images.pexels.com/photos/12698024/pexels-photo-12698024.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=2',
    pos: 'center',
    title: ['Branding', '& Creative.'],
    color: 'text-orange-400',
    grad: 'from-orange-400 to-amber-600',
    sub: 'Striking Visual Identities, UI/UX & Compelling Storytelling.'
  },
];

const variants = {
  enter: (dir) => ({ x: dir > 0 ? 200 : -200, opacity: 0, scale: 1.05 }),
  center: {
    x: 0, opacity: 1, scale: 1,
    transition: { x: { type: 'spring', stiffness: 300, damping: 30 }, opacity: { duration: 0.8 }, scale: { duration: 1.2, ease: [0.22, 1, 0.36, 1] } }
  },
  exit: (dir) => ({ x: dir > 0 ? -200 : 200, opacity: 0, scale: 0.95, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } })
};

export default function HeroSlider({ dark = true }) {

  const navigate = useNavigate();


  const [[current, dir], setCurrent] = useState([0, 0]);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  const paginate = (newDir) => {
    setCurrent(([prev]) => [(prev + newDir + slides.length) % slides.length, newDir]);
  };

  // Non-stop autoplay
  useEffect(() => {
    const timer = setInterval(() => paginate(1), 7000);
    return () => clearInterval(timer);
  }, []);

  // Keyboard
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') paginate(1);
      if (e.key === 'ArrowLeft') paginate(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const slide = slides[current];

  const handleMouse = (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * -20;
    setMouse({ x, y });
  };

  return (
    <div className="text-white antialiased overflow-hidden select-none" onMouseMove={handleMouse}>
      <section className="relative h-screen w-full overflow-hidden">
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.div
            key={current}
            custom={dir}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={(_, { offset }) => {
              if (offset.x < -100) paginate(1);
              else if (offset.x > 100) paginate(-1);
            }}
            className="absolute inset-0"
          >
            {/* Image with parallax */}
            <motion.img
              src={slide.img}
              initial={{ scale: 1.15 }}
              animate={{ scale: 1, x: mouse.x, y: mouse.y }}
              transition={{ scale: { duration: 7, ease: 'linear' }, x: { type: 'spring', stiffness: 50 }, y: { type: 'spring', stiffness: 50 } }}
              className="absolute inset-0 w-full h-full object-cover"
              style={{ objectPosition: slide.pos }}
            />

            {/* Overlays */}
            <div className={`absolute inset-0 ${dark ? 'bg-gradient-to-b from-black/70 via-black/40 to-black/90' : 'bg-black/60'}`} />
            <div className="absolute inset-0 opacity-[0.15] mix-blend-soft-light" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")` }} />
            <div className="absolute inset-0 shadow-[inset_0_0_200px_rgba(0,0,0,0.8)]" />

            {/* Content */}
            <div className="relative z-10 h-full flex flex-col items-center justify-center px-4 text-center">
              <motion.h1 className="font-black text-[clamp(2.5rem,10vw,7.5rem)] leading-[0.85] tracking-tighter">
                <motion.span initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1, duration: 0.6 }} className="block text-white drop-shadow-2xl">
                  {slide.title[0]}
                </motion.span>
                <motion.span initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.25, duration: 0.6 }} className={`block ${slide.color} drop-shadow-2xl`}>
                  {slide.title[1]}
                </motion.span>
              </motion.h1>

              <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.45, duration: 0.6 }} className="mt-6 max-w-2xl text-lg md:text-xl text-white/80 font-medium">
                {slide.sub}
              </motion.p>

              <motion.button 
              onClick={() => navigate('/services')}
              initial={{ y: 20, opacity: 0 }} 
              animate={{ y: 0, opacity: 1 }} 
              transition={{ delay: 0.6 }} 
              whileHover={{ scale: 1.05, y: -2 }} 
              whileTap={{ scale: 0.98 }} 
              className={`mt-10 px-8 py-4 rounded-full bg-gradient-to-r ${slide.grad} text-white font-semibold shadow-[0_0_30px_rgba(0,0,0,0.3)] backdrop-blur-sm border border-white/20`}>
                Explore Services →
              </motion.button>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Arrows */}
        <button onClick={() => paginate(-1)} className="group absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white/5 hover:bg-white/15 backdrop-blur-md border border-white/10 transition">
          <svg width="24" height="24" fill="none" stroke="white" strokeWidth="2"><path d="M15 18l-6-6 6-6" /></svg>
        </button>
        <button onClick={() => paginate(1)} className="group absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white/5 hover:bg-white/15 backdrop-blur-md border border-white/10 transition">
          <svg width="24" height="24" fill="none" stroke="white" strokeWidth="2"><path d="M9 6l6 6-6 6" /></svg>
        </button>

        {/* Bottom glass bar */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-6 px-6 py-3 rounded-full bg-black/30 backdrop-blur-xl border border-white/10">
          <span className="text-sm font-mono tracking-widest text-white/70">
            {String(current + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
          </span>
          <div className="flex gap-2">
            {slides.map((_, i) => (
              <button key={i} onClick={() => setCurrent([i, i > current ? 1 : -1])} className={`transition-all ${i === current ? 'w-8 h-1.5 bg-white rounded-full' : 'w-1.5 h-1.5 bg-white/40 rounded-full hover:bg-white/70'}`} />
            ))}
          </div>
        </div>

        {/* Progress bar */}
        <div className="absolute bottom-0 inset-x-0 h- bg-white/10 z-20">
          <motion.div
            key={current}
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 7, ease: 'linear' }}
            className={`h-full bg-gradient-to-r ${slide.grad} shadow-[0_0_20px_rgba(255,255,255,0.3)]`}
          />
        </div>
      </section>
    </div>
  );
}

// import { useEffect, useState, useRef } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';

// const slides = [
//   {
//     // img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1920&q=80',
//     img: 'https://images.pexels.com/photos/6476785/pexels-photo-6476785.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=2',
//     pos: 'center',
//     title: ['Digital', 'Marketing.'],
//     color: 'text-emerald-400',
//     sub: 'Data-Driven SEO, Paid Ads & High-Converting Campaigns.'
//   },
//   {
//     // img: 'https://images.unsplash.com/photo-1681164315014-06bf36b2597a?q=80&w=1170&auto=format&fit=crop',
//     img: 'https://images.pexels.com/photos/7681835/pexels-photo-7681835.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=2',
//     pos: 'center',
//     title: ['Complete', 'Tech Support.'],
//     color: 'text-cyan-400',
//     sub: '24/7 IT Infrastructure, Cloud Management & Enterprise Solutions.'
//   },
//   {
//     // img: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1920&q=80',
//     img: 'https://images.pexels.com/photos/3861951/pexels-photo-3861951.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=2',
//     pos: 'center 30%',
//     title: ['Web & App', 'Development.'],
//     color: 'text-pink-500',
//     sub: 'Next-Gen Mobile Apps & Scalable Web Architectures.'
//   },
//   {
//     // img: 'https://images.unsplash.com/photo-1661160094555-a798a7df499f?q=80&w=1632&auto=format&fit=crop',
//     img: 'https://images.pexels.com/photos/533446/pexels-photo-533446.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=2',
//     pos: 'center 20%',
//     title: ['Social Media', 'Management.'],
//     color: 'text-blue-400',
//     sub: 'Viral Strategies, Community Growth & Influencer Partnerships.'
//   },
//   {
//     // img: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1920&q=80',
//     img: 'https://images.pexels.com/photos/8638300/pexels-photo-8638300.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=2',
//     pos: 'center 25%',
//     title: ['Public', 'Relations.'],
//     color: 'text-purple-400',
//     sub: 'Strategic Communications, Media Placement & Brand Reputation.'
//   },
//   {
//     // img: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1920&q=80',
//     img: 'https://images.pexels.com/photos/12698024/pexels-photo-12698024.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=2',
//     pos: 'center',
//     title: ['Branding', '& Creative.'],
//     color: 'text-orange-400',
//     sub: 'Striking Visual Identities, UI/UX & Compelling Storytelling.'
//   },
// ];


// const variants = {
//   enter: (dir) => ({ x: dir > 0? 200 : -200, opacity: 0, scale: 1.05 }),
//   center: {
//     x: 0, opacity: 1, scale: 1,
//     transition: { x: { type: 'spring', stiffness: 300, damping: 30 }, opacity: { duration: 0.8 }, scale: { duration: 1.2, ease: [0.22, 1, 0.36, 1] } }
//   },
//   exit: (dir) => ({ x: dir > 0? -200 : 200, opacity: 0, scale: 0.95, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } })
// };

// export default function HeroSlider({ dark = true }) {
//   const [[current, dir], setCurrent] = useState([0, 0]);

//   const paginate = (newDir) => {
//     setCurrent(([prev]) => [(prev + newDir + slides.length) % slides.length, newDir]);
//   };

//   // NON-STOP AUTOPLAY — no pause, no hover stop
//   useEffect(() => {
//     const timer = setInterval(() => paginate(1), 7000); // 7 sec per slide
//     return () => clearInterval(timer);
//   }, []); // empty dependency = kabhi reset nahi hoga

//   const slide = slides[current];

//   return (
//     <div className="text-white antialiased overflow-hidden select-none">
//       <section className="relative h-screen w-full overflow-hidden">
//         <AnimatePresence initial={false} custom={dir} mode="popLayout">
//           <motion.div
//             key={current}
//             custom={dir}
//             variants={variants}
//             initial="enter"
//             animate="center"
//             exit="exit"
//             drag="x"
//             dragConstraints={{ left: 0, right: 0 }}
//             onDragEnd={(_, { offset }) => {
//               if (offset.x < -100) paginate(1);
//               else if (offset.x > 100) paginate(-1);
//             }}
//             className="absolute inset-0"
//           >
//             <motion.img
//               src={slide.img}
//               initial={{ scale: 1.15 }}
//               animate={{ scale: 1 }}
//               transition={{ duration: 7, ease: 'linear' }}
//               className="absolute inset-0 w-full h-full object-cover"
//               style={{ objectPosition: slide.pos }}
//             />
//             <div className={`absolute inset-0 ${dark? 'bg-gradient-to-b from-black/70 via-black/50 to-black/90' : 'bg-black/60'}`} />

//             <div className="relative z-10 h-full flex items-center justify-center px-4 text-center">
//               <h1 className="font-black text-[clamp(2.5rem,10vw,7.5rem)] leading-[0.85]">
//                 <span className="block text-white">{slide.title[0]}</span>
//                 <span className={`block ${slide.color}`}>{slide.title[1]}</span>
//               </h1>
//             </div>
//           </motion.div>
//         </AnimatePresence>

//         {/* Progress bar — har 7 sec me restart, kabhi rukega nahi */}
//         <div className="absolute bottom-0 inset-x-0 h-1 bg-white/10 z-20">
//           <motion.div
//             key={current}
//             initial={{ width: '0%' }}
//             animate={{ width: '100%' }}
//             transition={{ duration: 7, ease: 'linear', repeat: 0 }}
//             className="h-full bg-gradient-to-r from-[#e81c7e] to-[#6b21a8]"
//           />
//         </div>
//       </section>
//     </div>
//   );
// }





// import { useEffect, useRef, useState } from 'react';
// import gsap from 'gsap';

// const slides = [
//   {
//     img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1920&q=80',
//     pos: 'center',
//     title: ['Digital', 'Marketing.'],
//     color: 'text-emerald-600',
//     sub: 'Data-Driven SEO, Paid Ads & High-Converting Campaigns.'
//   },
//   {
//     img: 'https://images.unsplash.com/photo-1681164315014-06bf36b2597a?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
//     pos: 'center',
//     title: ['Complete', 'Tech Support.'],
//     color: 'text-cyan-700',
//     sub: '24/7 IT Infrastructure, Cloud Management & Enterprise Solutions.'
//   },
//   {
//     img: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1920&q=80',
//     pos: 'center 30%',
//     title: ['Web & App', 'Development.'],
//     color: 'text-[#c01463]',
//     sub: 'Next-Gen Mobile Apps & Scalable Web Architectures.'
//   },
//   {
//     img: 'https://images.unsplash.com/photo-1661160094555-a798a7df499f?q=80&w=1632&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
//     pos: 'center 20%',
//     title: ['Social Media', 'Management.'],
//     color: 'text-blue-600',
//     sub: 'Viral Strategies, Community Growth & Influencer Partnerships.'
//   },
//   {
//     img: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1920&q=80',
//     pos: 'center 25%',
//     title: ['Public', 'Relations.'],
//     color: 'text-purple-700',
//     sub: 'Strategic Communications, Media Placement & Brand Reputation.'
//   },
//   {
//     img: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1920&q=80',
//     pos: 'center',
//     title: ['Branding', '& Creative.'],
//     color: 'text-orange-700',
//     sub: 'Striking Visual Identities, UI/UX & Compelling Storytelling.'
//   },
// ];


// export default function HeroSlider({ dark }) {
//   const [current, setCurrent] = useState(0);
//   const track = useRef(null);
//   const progress = useRef(null);

//   useEffect(() => {
//     const ctx = gsap.context(() => {
//       document.querySelectorAll('.split-text').forEach((h) => {
//         if (!h.dataset.split) {
//           h.dataset.split = '1';
//           h.innerHTML = [...h.textContent].map((c) => `<span class="char inline-block">${c === ' ' ? '&nbsp;' : c}</span>`).join('');
//         }
//       });
//     });
//     return () => ctx.revert();
//   }, []);

//   // Purana `useEffect` complete override karein
//   useEffect(() => {
//     const ctx = gsap.context(() => {
//       const slideTo = (i) => {
//         // 1. **IMAGE SLIDE: Extremely Smooth Deceleration**
//         // Maine duration ko 0.75s se seedha 2.2s kar diya hai bahut dheere dheere glide karne ke liye.
//         // Aur easing ko 'expo.out' kar diya hai jo end mein buttery smooth ho kar rukti hai.
//         gsap.to(track.current, {
//           x: -i * window.innerWidth,
//           duration: 2.2, // Bahut smooth glide (Aap isko 2.5 bhi try kar sakte hain)
//           ease: 'expo.out' // Mechanical feeling hatane ke liye
//         });

//         const slide = document.querySelector(`[data-s="${i}"]`);

//         if (slide) {
//           // 2. **TEXT SYNC: Adjust Delay and Duration**
//           // Text animation ko slide ke arrival se sync kiya hai taaki vo visually disturb na kare.
//           // Slide 2+ seconds ki hai, toh delay ko 1.1s kiya hai taaki text slide slow hone ke baad aaram se float kare.
//           gsap.fromTo(
//             slide.querySelectorAll('.char'),
//             { yPercent: 120, opacity: 0 },
//             {
//               yPercent: 0,
//               opacity: 1,
//               stagger: 0.03, // Text characters ka stagger gap thoda smooth kiya
//               duration: 1.5, // Text aaram se float hokar aayega
//               ease: 'power4.out',
//               delay: 1.1 // Zyada delay, jab slide decelerate ho
//             }
//           );
//         }

//         gsap.killTweensOf(progress.current);
//         gsap.set(progress.current, { width: 0 });

//         // 3. **PROGRESS BAR: Longer View Time**
//         // Jab transition itna slow hai, toh user ko content dekhne ke liye zyada time chahiye.
//         // Duration ko 4.5s se 7s kar diya hai.
//         gsap.to(progress.current, {
//           width: '100%',
//           duration: 7, // Ek image screen par kitni der rukegi
//           ease: 'none',
//           onComplete: () => setCurrent((i + 1) % slides.length)
//         });
//       };

//       slideTo(current);
//       const onR = () => gsap.set(track.current, { x: -current * window.innerWidth });
//       window.addEventListener('resize', onR);
//       return () => window.removeEventListener('resize', onR);
//     });
//     return () => ctx.revert();
//   }, [current]);

//   return (
//     <div className="text-white antialiased overflow-hidden">
//       <section className="relative h-screen w-full overflow-hidden">
//         <div ref={track} className="flex h-full">
//           {slides.map((s, i) => (
//             <div key={i} data-s={i} className="relative w-screen h-screen shrink-0">
//               <img src={s.img} className="absolute inset-0 w-full h-full object-cover" style={{ objectPosition: s.pos }} alt={s.title.join(' ')} />
//               <div className={`absolute inset-0 ${dark ? 'bg-gradient-to-b from-black/70 via-black/50 to-black/85' : 'bg-gradient-to-b from-black/45 via-black/30 to-black/65'}`} />
//               <div className="relative z-10 h-full flex items-center justify-center px-4 text-center pt-20">
//                 <div className="overflow-hidden">
//                   {/* <h1 className="font-black leading-[0.85] tracking-[-0.02em] text-[clamp(2.5rem,10vw,7.5rem)] text-white">
//                     <span className="block split-text">{s.title[0]}</span>
//                     <span className={`block split-text ${s.color}`}>{s.title[1]}</span>
//                   </h1> */}
//                   <h1
//                     className="font-black leading-[0.85] tracking-[-0.02em] text-[clamp(2.5rem,10vw,7.5rem)] text-white drop-shadow-[0_8px_26px_rgba(0,0,0,0.75)]"
//                     style={{ WebkitTextStroke: '1px rgba(0,0,0,0.35)' }}
//                   >
//                     <span className="block split-text">{s.title[0]}</span>
//                     <span
//                       className={`block split-text ${s.color} drop-shadow-[0_8px_22px_rgba(0,0,0,0.85)]`}
//                       style={{ WebkitTextStroke: '1px rgba(0,0,0,0.45)' }}
//                     >
//                       {s.title[1]}
//                     </span>
//                   </h1>

//                   <p className="mt-5 text-white/80 text-base sm:text-lg max-w-2xl mx-auto">{s.sub}</p>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//         <div className="absolute bottom-0 inset-x-0 h-1 bg-white/10">
//           <div ref={progress} className="h-full w-0 bg-gradient-to-r from-[#e81c7e] to-[#6b21a8]" />
//         </div>
//       </section>
//     </div>
//   );
// }