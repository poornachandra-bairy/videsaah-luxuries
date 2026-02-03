'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function Hero() {
    return (
        <section className="hero">
            {/* Background & Smoke Effect */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                background: 'var(--color-ivory)',
                zIndex: 1,
                overflow: 'hidden'
            }}>
                {/* Animated gradients simulating smoke */}
                <motion.div
                    animate={{
                        x: [0, 50, -30, 0],
                        y: [0, -40, 20, 0],
                        opacity: [0.3, 0.5, 0.3],
                        scale: [1, 1.2, 1],
                    }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    style={{
                        position: 'absolute',
                        top: '20%',
                        left: '30%',
                        width: '600px',
                        height: '600px',
                        borderRadius: '50%',
                        background: 'radial-gradient(circle, rgba(168, 159, 145, 0.2) 0%, rgba(246, 244, 238, 0) 70%)',
                        filter: 'blur(60px)',
                    }}
                />
                <motion.div
                    animate={{
                        x: [0, -40, 40, 0],
                        y: [0, 30, -50, 0],
                        opacity: [0.2, 0.4, 0.2],
                        scale: [1, 1.3, 1],
                    }}
                    transition={{
                        duration: 25,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 2
                    }}
                    style={{
                        position: 'absolute',
                        bottom: '10%',
                        right: '20%',
                        width: '700px',
                        height: '700px',
                        borderRadius: '50%',
                        background: 'radial-gradient(circle, rgba(200, 200, 200, 0.15) 0%, rgba(246, 244, 238, 0) 70%)',
                        filter: 'blur(80px)',
                    }}
                />
                <motion.div
                    animate={{
                        x: [0, 30, -30, 0],
                        y: [0, -20, -40, 0],
                        opacity: [0.1, 0.3, 0.1],
                    }}
                    transition={{
                        duration: 18,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        width: '800px',
                        height: '800px',
                        borderRadius: '50%',
                        background: 'radial-gradient(circle, rgba(26, 26, 26, 0.03) 0%, rgba(246, 244, 238, 0) 70%)',
                        filter: 'blur(100px)',
                    }}
                />
            </div>

            {/* Content */}
            <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', padding: '0 20px' }}>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 0.7, y: 0 }}
                    transition={{ duration: 1.5, delay: 0.5 }}
                    style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '0.9rem',
                        letterSpacing: '0.3em',
                        textTransform: 'uppercase',
                        marginBottom: '1.5rem',
                        color: 'var(--color-taupe)'
                    }}
                >
                    Slow Living • Ancient Wisdom
                </motion.p>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.5, delay: 1, ease: 'easeOut' }}
                    style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: 'clamp(3rem, 6vw, 5.5rem)',
                        lineHeight: 1.1,
                        color: 'var(--color-charcoal)',
                        maxWidth: '900px',
                        margin: '0 auto 3rem auto',
                        fontWeight: 300
                    }}
                >
                    Where Fragrance <br />
                    <span style={{ fontStyle: 'italic', fontFamily: 'var(--font-serif)' }}>Becomes</span> Ritual
                </motion.h1>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.2, delay: 1.8 }}
                >
                    <a href="#" style={{
                        display: 'inline-block',
                        padding: '1.2rem 2.5rem',
                        border: '1px solid var(--color-charcoal)',
                        color: 'var(--color-charcoal)',
                        fontFamily: 'var(--font-sans)',
                        fontSize: '0.8rem',
                        letterSpacing: '0.2em',
                        textTransform: 'uppercase',
                        transition: 'all 0.4s ease',
                        background: 'transparent'
                    }}
                        className="btn-luxury"
                    >
                        Enter the Ritual
                    </a>
                </motion.div>
            </div>

            <style jsx>{`
        .hero {
          width: 100%;
          height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
        }
        .btn-luxury:hover {
          background: var(--color-charcoal) !important;
          color: var(--color-ivory) !important;
          letter-spacing: 0.25em !important;
        }
      `}</style>
        </section>
    );
}
