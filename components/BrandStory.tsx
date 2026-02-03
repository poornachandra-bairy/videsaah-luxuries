'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function BrandStory() {
    return (
        <section style={{ padding: '8rem 2rem', background: 'var(--color-ivory)', position: 'relative', overflow: 'hidden' }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '4rem', alignItems: 'center' }}>

                {/* Text Side (Left) */}
                <div style={{ gridColumn: 'span 5', position: 'relative', zIndex: 10 }}>
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 1 }}
                    >
                        <h4 style={{
                            fontFamily: 'var(--font-sans)',
                            fontSize: '0.8rem',
                            letterSpacing: '0.2em',
                            textTransform: 'uppercase',
                            color: 'var(--color-taupe)',
                            marginBottom: '2rem'
                        }}>
                            Our Origin
                        </h4>
                        <h2 style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: 'clamp(2.5rem, 4vw, 3.5rem)',
                            lineHeight: 1.2,
                            color: 'var(--color-charcoal)',
                            marginBottom: '3rem'
                        }}>
                            Born from the<br />Sacred Texts of Ayurveda
                        </h2>
                        <p style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: '1.2rem',
                            lineHeight: 1.6,
                            color: 'var(--color-charcoal)',
                            opacity: 0.8,
                            marginBottom: '2rem'
                        }}>
                            We blend ancient botanical wisdom with modern fragrance artistry. Each scent is a chapter from the Vedas, reimagined for the contemporary sanctuary.
                        </p>
                        <p style={{
                            fontFamily: 'var(--font-sans)',
                            fontSize: '0.9rem',
                            lineHeight: 1.6,
                            color: 'var(--color-taupe)'
                        }}>
                            Sourced ethically from the foothills of Mysore and the valleys of Kashmir. Hand-rolled by artisans who have practiced the craft for generations.
                        </p>
                    </motion.div>
                </div>

                {/* Image Side (Right) */}
                <div style={{ gridColumn: 'span 7', position: 'relative' }}>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 1.2 }}
                        style={{ position: 'relative', height: '600px', width: '100%', overflow: 'hidden' }}
                    >
                        <Image
                            src="/images/brand_story.png"
                            alt="Ancient botanical manuscript"
                            fill
                            style={{ objectFit: 'cover' }}
                            sizes="(max-width: 768px) 100vw, 50vw"
                        />
                        <div style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100%',
                            background: 'rgba(246, 244, 238, 0.1)' // faint overlay
                        }} />
                    </motion.div>
                    {/* Parallax element decorative */}
                    <motion.div
                        style={{
                            position: 'absolute',
                            bottom: '-40px',
                            left: '-40px',
                            width: '200px',
                            height: '200px',
                            background: 'var(--color-ivory)',
                            padding: '2rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            zIndex: 20
                        }}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5, duration: 1 }}
                    >
                        <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', textAlign: 'center', fontStyle: 'italic' }}>
                            "Stillness is the ultimate luxury."
                        </p>
                    </motion.div>
                </div>

            </div>
            <style jsx>{`
        @media (max-width: 900px) {
          div[style*="grid-template-columns"] {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
          div[style*="grid-column: span 5"], div[style*="grid-column: span 7"] {
            grid-column: span 1 !important;
          }
        }
      `}</style>
        </section>
    );
}
