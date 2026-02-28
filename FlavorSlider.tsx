'use client';
// components/FlavorSlider.tsx
import { useRef } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useCart } from './CartProvider';
import type { Drink } from '@/lib/types';
import { ShoppingBag, ChevronLeft, ChevronRight } from 'lucide-react';

function StatBar({ value, color }: { value: number; color: string }) {
  return (
    <div className="stat-bar-track">
      <motion.div
        className="stat-bar-fill"
        style={{ backgroundColor: color, width: `${value}%` }}
        initial={{ width: 0 }}
        whileInView={{ width: `${value}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      />
    </div>
  );
}

function DrinkSlide({ drink }: { drink: Drink }) {
  const { add } = useCart();

  return (
    <motion.div
      className="glass-card flex-shrink-0 w-72 md:w-80 p-6 flex flex-col gap-4 cursor-default"
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      {/* Color swatch + name */}
      <div className="flex items-start justify-between">
        <div>
          <p className="section-eyebrow mb-1">{drink.flavor}</p>
          <h3 className="font-playfair text-2xl">{drink.name}</h3>
          <p className="text-sm text-[#9E9082] mt-1">{drink.tagline}</p>
        </div>
        <div
          className="w-14 h-14 rounded-2xl shadow-inner flex-shrink-0"
          style={{
            background: `radial-gradient(circle at 30% 30%, white 0%, ${drink.color} 60%, ${drink.color}AA 100%)`,
          }}
        />
      </div>

      {/* Stats */}
      <div className="space-y-3">
        <div>
          <div className="flex justify-between text-xs mb-1 text-[#9E9082]">
            <span>Energy</span><span>{drink.energy_score}</span>
          </div>
          <StatBar value={drink.energy_score} color="#B8845A" />
        </div>
        <div>
          <div className="flex justify-between text-xs mb-1 text-[#9E9082]">
            <span>Hydration</span><span>{drink.hydration_score}</span>
          </div>
          <StatBar value={drink.hydration_score} color="#4A6741" />
        </div>
        <div>
          <div className="flex justify-between text-xs mb-1 text-[#9E9082]">
            <span>Caffeine</span><span>{drink.caffeine_mg}mg</span>
          </div>
          <StatBar value={Math.min(drink.caffeine_mg, 200) / 2} color="#6B5B73" />
        </div>
      </div>

      {/* Moods */}
      <div className="flex flex-wrap gap-1.5">
        {drink.moods.map(m => (
          <span key={m} className="text-[10px] px-2.5 py-1 rounded-full bg-[#2C2416]/8 text-[#9E9082] capitalize">
            {m}
          </span>
        ))}
      </div>

      {/* Price + Add */}
      <div className="flex items-center justify-between pt-1">
        <span className="font-playfair text-xl font-bold">${drink.price.toFixed(2)}</span>
        <button
          onClick={() => add(drink)}
          className="btn-earth py-2 px-4 text-sm"
        >
          <ShoppingBag size={14} /> Add
        </button>
      </div>
    </motion.div>
  );
}

export default function FlavorSlider({ drinks }: { drinks: Drink[] }) {
  const ref = useRef<HTMLDivElement>(null);

  const scroll = (dir: 'left' | 'right') => {
    if (!ref.current) return;
    ref.current.scrollBy({ left: dir === 'right' ? 340 : -340, behavior: 'smooth' });
  };

  if (!drinks.length) {
    return (
      <div className="flex gap-6 px-6 overflow-hidden">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="glass-card flex-shrink-0 w-72 h-72 animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div className="relative">
      {/* Nav buttons */}
      <div className="container mx-auto px-6 flex justify-end gap-2 mb-4">
        <button
          onClick={() => scroll('left')}
          className="w-9 h-9 rounded-full border border-[#2C2416]/20 flex items-center justify-center hover:bg-[#2C2416]/8 transition-colors"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          onClick={() => scroll('right')}
          className="w-9 h-9 rounded-full border border-[#2C2416]/20 flex items-center justify-center hover:bg-[#2C2416]/8 transition-colors"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Slider */}
      <div
        ref={ref}
        className="flavor-scroll flex gap-5 overflow-x-auto px-6 pb-4"
      >
        {drinks.map((drink, i) => (
          <motion.div
            key={drink.id}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
          >
            <DrinkSlide drink={drink} />
          </motion.div>
        ))}
      </div>

      {/* Gradient fades */}
      <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-[#F5F0E8] to-transparent pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-[#F5F0E8] to-transparent pointer-events-none" />
    </div>
  );
}
