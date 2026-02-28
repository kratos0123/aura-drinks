'use client';
// components/Navbar.tsx
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useCart } from './CartProvider';

const links = [
  { href: '/', label: 'Home' },
  { href: '/menu', label: 'Menu' },
  { href: '/admin', label: 'Admin' },
];

export default function Navbar() {
  const pathname = usePathname();
  const { items } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const totalQty = items.reduce((s, i) => s + i.quantity, 0);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-5xl"
    >
      <nav className="glass-card px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="font-playfair text-xl font-bold tracking-tight">
          Aura<span className="text-[#4A6741]">.</span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={`text-sm transition-colors duration-200 ${
                  pathname === l.href
                    ? 'text-[#4A6741] font-semibold'
                    : 'text-[#9E9082] hover:text-[#2C2416]'
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right actions */}
        <div className="flex items-center gap-3">
          <Link
            href="/cart"
            className="relative p-2 rounded-full hover:bg-[#2C2416]/8 transition-colors"
          >
            <ShoppingBag size={20} />
            {totalQty > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#4A6741] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {totalQty}
              </span>
            )}
          </Link>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 rounded-full hover:bg-[#2C2416]/8 transition-colors"
            onClick={() => setMobileOpen(v => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card mt-2 px-6 py-4 flex flex-col gap-4 md:hidden"
        >
          {links.map(l => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setMobileOpen(false)}
              className={`text-sm py-1 ${
                pathname === l.href ? 'text-[#4A6741] font-semibold' : 'text-[#9E9082]'
              }`}
            >
              {l.label}
            </Link>
          ))}
        </motion.div>
      )}
    </motion.header>
  );
}
