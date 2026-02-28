'use client';
// app/page.tsx — Landing Page
import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Leaf, Sparkles, Wind } from 'lucide-react';
import MixologyChat from '@/components/MixologyChat';
import SplineBottle from '@/components/SplineBottle';
import FlavorSlider from '@/components/FlavorSlider';
import type { Drink } from '@/lib/types';

// ─── Fade-in wrapper ────────────────────────────────────────────────────────
function FadeUp({ children, delay = 0, className = '' }: {
  children: React.ReactNode; delay?: number; className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

// ─── Floating badge ─────────────────────────────────────────────────────────
function FloatingBadge({ icon: Icon, label, value, style }: {
  icon: any; label: string; value: string; style?: React.CSSProperties;
}) {
  return (
    <motion.div
      className="glass-card absolute px-4 py-3 flex items-center gap-3 select-none"
      style={style}
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
    >
      <div className="w-8 h-8 rounded-full bg-[#4A6741]/15 flex items-center justify-center">
        <Icon size={16} className="text-[#4A6741]" />
      </div>
      <div>
        <p className="text-[10px] text-[#9E9082] uppercase tracking-wider">{label}</p>
        <p className="text-sm font-semibold text-[#2C2416]">{value}</p>
      </div>
    </motion.div>
  );
}

// ─── Main ────────────────────────────────────────────────────────────────────
export default function LandingPage() {
  const [drinks, setDrinks] = useState<Drink[]>([]);
  const [chatOpen, setChatOpen] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const heroY       = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);

  useEffect(() => {
    fetch('/api/drinks')
      .then(r => r.json())
      .then(data => setDrinks(data.drinks || []));
  }, []);

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center overflow-hidden pt-20"
      >
        {/* Background orbs */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[10%] left-[5%] w-96 h-96 rounded-full bg-[#8FAB8A]/20 blur-3xl" />
          <div className="absolute bottom-[10%] right-[5%] w-80 h-80 rounded-full bg-[#B8845A]/15 blur-3xl" />
        </div>

        <motion.div
          style={{ opacity: heroOpacity, y: heroY }}
          className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center"
        >
          {/* Left copy */}
          <div className="space-y-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-2"
            >
              <span className="section-eyebrow">Nature Distilled</span>
              <div className="h-px w-12 bg-[#B8845A]" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-playfair text-6xl lg:text-7xl xl:text-8xl leading-[0.95] text-balance"
            >
              Drink
              <br />
              <em className="text-[#4A6741]">with</em>
              <br />
              intention.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="text-lg text-[#9E9082] max-w-md leading-relaxed"
            >
              Aura crafts botanical drinks from wild-harvested plants, 
              cold-pressed fruits, and ancient adaptogenic roots. Every 
              sip restores your natural rhythm.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-wrap gap-4"
            >
              <Link href="/menu" className="btn-earth">
                Explore Drinks <ArrowRight size={18} />
              </Link>
              <button
                onClick={() => setChatOpen(true)}
                className="btn-ghost"
              >
                <Sparkles size={16} /> Mood Mixer
              </button>
            </motion.div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="flex gap-8 pt-4"
            >
              {[
                { n: '100%', label: 'Natural' },
                { n: '0g', label: 'Refined Sugar' },
                { n: '12+', label: 'Botanicals' },
              ].map(s => (
                <div key={s.label}>
                  <p className="font-playfair text-2xl font-bold">{s.n}</p>
                  <p className="text-xs text-[#9E9082] mt-0.5">{s.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — 3D bottle */}
          <div className="relative flex items-center justify-center h-[520px] lg:h-[640px]">
            <SplineBottle />

            {/* Floating badges */}
            <FloatingBadge
              icon={Leaf}
              label="Adaptogens"
              value="Ashwagandha & Reishi"
              style={{ top: '8%', left: '-2%' }}
            />
            <FloatingBadge
              icon={Wind}
              label="Hydration Score"
              value="95 / 100"
              style={{ bottom: '15%', right: '-4%' }}
            />
          </div>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] tracking-widest uppercase text-[#9E9082]">Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-px h-8 bg-gradient-to-b from-[#B8845A] to-transparent"
          />
        </motion.div>
      </section>

      {/* ── FLAVOR SLIDER ───────────────────────────────────────────────────── */}
      <section className="py-24 overflow-hidden">
        <div className="container mx-auto px-6 mb-12">
          <FadeUp>
            <p className="section-eyebrow mb-3">Our Collection</p>
            <h2 className="font-playfair text-4xl lg:text-5xl">
              Find your <em>flavor</em>.
            </h2>
          </FadeUp>
        </div>
        <FadeUp delay={0.1}>
          <FlavorSlider drinks={drinks} />
        </FadeUp>
      </section>

      {/* ── WHY AURA ────────────────────────────────────────────────────────── */}
      <section className="py-24 container mx-auto px-6">
        <FadeUp className="text-center mb-16">
          <p className="section-eyebrow mb-3">Philosophy</p>
          <h2 className="font-playfair text-4xl lg:text-5xl max-w-xl mx-auto text-balance">
            The earth gives. We bottle it.
          </h2>
        </FadeUp>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: '🌿',
              title: 'Wild-Harvested',
              desc: 'Our botanicals are gathered by hand from certified organic farms and wild forests across four continents.',
            },
            {
              icon: '❄️',
              title: 'Cold-Pressed',
              desc: 'We never heat our ingredients. Cold-pressing locks in every enzyme, vitamin, and subtle aromatic note.',
            },
            {
              icon: '✨',
              title: 'Adaptogenic',
              desc: 'Ancient wisdom meets modern science. Each blend is calibrated to support your body\'s natural stress response.',
            },
          ].map((card, i) => (
            <FadeUp key={card.title} delay={i * 0.1}>
              <div className="glass-card p-8 h-full hover:-translate-y-1 transition-transform duration-300">
                <div className="text-3xl mb-5">{card.icon}</div>
                <h3 className="font-playfair text-xl mb-3">{card.title}</h3>
                <p className="text-[#9E9082] leading-relaxed text-sm">{card.desc}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* ── CTA BANNER ──────────────────────────────────────────────────────── */}
      <section className="py-24 container mx-auto px-6">
        <FadeUp>
          <div className="relative overflow-hidden rounded-3xl bg-[#2C2416] text-[#F5F0E8] p-12 lg:p-20 text-center">
            {/* bg orbs */}
            <div className="absolute top-0 left-1/4 w-72 h-72 bg-[#4A6741]/30 blur-3xl rounded-full pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-[#B8845A]/25 blur-3xl rounded-full pointer-events-none" />
            <div className="relative z-10">
              <p className="text-[#8FAB8A] text-xs tracking-[0.2em] uppercase mb-4">Limited Drop</p>
              <h2 className="font-playfair text-4xl lg:text-6xl mb-6 text-balance">
                Your aura, elevated.
              </h2>
              <p className="text-[#C8D8C4] max-w-md mx-auto mb-8 leading-relaxed">
                Order before Sunday and get free shipping on any 6-pack. 
                Use code <strong className="text-white">AURA25</strong> at checkout.
              </p>
              <Link href="/menu" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#F5F0E8] text-[#2C2416] font-semibold hover:bg-white transition-colors">
                Shop Now <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </FadeUp>
      </section>

      {/* ── Mixology AI Chat ─────────────────────────────────────────────────── */}
      <MixologyChat open={chatOpen} onClose={() => setChatOpen(false)} drinks={drinks} />
    </>
  );
}
