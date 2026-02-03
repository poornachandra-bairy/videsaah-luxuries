'use client';

import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu, Search, User, X } from 'lucide-react';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const { scrollY } = useScroll();

    useMotionValueEvent(scrollY, "change", (latest) => {
        setIsScrolled(latest > 50);
    });

    return (
        <>
            <motion.nav
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    zIndex: 100,
                    padding: '2rem 3rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    color: 'var(--color-charcoal)',
                    transition: 'padding 0.3s ease, background 0.3s ease',
                    background: isScrolled ? 'rgba(246, 244, 238, 0.95)' : 'transparent',
                    backdropFilter: isScrolled ? 'blur(10px)' : 'none',
                    borderBottom: isScrolled ? '1px solid rgba(0,0,0,0.05)' : 'none',
                }}
                animate={{
                    padding: isScrolled ? '1rem 3rem' : '2rem 3rem',
                }}
            >
                {/* Left: Mobile Menu / Links */}
                <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                    <div className="mobile-only">
                        <Menu size={20} strokeWidth={1} style={{ cursor: 'pointer' }} />
                    </div>
                    <div style={{ display: 'flex', gap: '2rem', fontFamily: 'var(--font-sans)', fontSize: '0.9rem', letterSpacing: '0.05em', textTransform: 'uppercase' }} className="desktop-only">
                        <Link href="/">Home</Link>
                        <Link href="/rituals">Rituals</Link>
                        <Link href="/ingredients">Ingredients</Link>
                        <Link href="/journal">Journal</Link>
                    </div>
                </div>

                {/* Center: Logo */}
                <div style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)' }}>
                    <Link href="/">
                        <h1 style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: '1.8rem',
                            fontWeight: 400,
                            letterSpacing: '0.15em',
                            textTransform: 'uppercase',
                            margin: 0,
                            cursor: 'pointer'
                        }}>
                            Vedisaah
                        </h1>
                    </Link>
                </div>

                {/* Right: Icons */}
                <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                    <div onClick={() => setIsSearchOpen(true)} style={{ cursor: 'pointer' }}>
                        <Search size={20} strokeWidth={1} />
                    </div>
                    <Link href="/account">
                        <User size={20} strokeWidth={1} style={{ cursor: 'pointer' }} />
                    </Link>
                    <Link href="/cart">
                        <div style={{ position: 'relative', cursor: 'pointer' }}>
                            <ShoppingBag size={20} strokeWidth={1} />
                            <span style={{
                                position: 'absolute',
                                top: -5,
                                right: -8,
                                fontSize: '0.7rem',
                                background: 'var(--color-charcoal)',
                                color: 'var(--color-ivory)',
                                width: '16px',
                                height: '16px',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>0</span>
                        </div>
                    </Link>
                </div>

                <style jsx>{`
          .mobile-only { display: none; }
          @media (max-width: 768px) {
            .desktop-only {
              display: none !important;
            }
            .mobile-only {
              display: block !important;
            }
          }
        `}</style>
            </motion.nav>

            {/* Search Overlay */}
            <AnimatePresence>
                {isSearchOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        style={{
                            position: 'fixed',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '300px',
                            background: 'var(--color-ivory)',
                            zIndex: 101,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            borderBottom: '1px solid rgba(0,0,0,0.1)'
                        }}
                    >
                        <div style={{ position: 'absolute', top: '2rem', right: '3rem', cursor: 'pointer' }} onClick={() => setIsSearchOpen(false)}>
                            <X size={24} strokeWidth={1} />
                        </div>
                        <div style={{ width: '100%', maxWidth: '600px', textAlign: 'center' }}>
                            <input
                                type="text"
                                placeholder="Search rituals, ingredients..."
                                style={{
                                    width: '100%',
                                    background: 'transparent',
                                    border: 'none',
                                    borderBottom: '1px solid var(--color-charcoal)',
                                    padding: '1rem',
                                    fontSize: '1.5rem',
                                    fontFamily: 'var(--font-serif)',
                                    color: 'var(--color-charcoal)',
                                    outline: 'none',
                                    textAlign: 'center'
                                }}
                                autoFocus
                            />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
