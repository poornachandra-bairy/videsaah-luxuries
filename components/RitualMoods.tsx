'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

const moods = [
    { name: 'Calm', image: '/images/mood_calm.png', color: '#A89F91' },
    { name: 'Focus', image: '/images/mood_focus.png', color: '#2C3E30' },
    { name: 'Purify', image: '/images/mood_purify.png', color: '#C5B358' },
    { name: 'Rest', image: '/images/brand_story.png', color: '#1A1A1A' } // Fallback image
];

export default function RitualMoods() {
    return (
        <section style={{ padding: '6rem 2rem', background: 'var(--color-ivory)' }}>
            <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
                <h2 style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '2rem',
                    marginBottom: '3rem',
                    textAlign: 'center',
                    fontWeight: 300
                }}>
                    How do you wish to feel?
                </h2>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', height: '600px' }}>
                    {moods.map((mood, index) => (
                        <motion.div
                            key={mood.name}
                            initial={{ filter: 'grayscale(80%)', opacity: 0.9 }}
                            whileHover={{ filter: 'grayscale(0%)', opacity: 1, flex: 2 }}
                            style={{
                                position: 'relative',
                                height: '100%',
                                overflow: 'hidden',
                                cursor: 'pointer',
                                transition: 'all 0.6s ease'
                            }}
                        >
                            <Image
                                src={mood.image}
                                alt={mood.name}
                                fill
                                style={{ objectFit: 'cover' }}
                            />
                            <div style={{
                                position: 'absolute',
                                inset: 0,
                                background: 'rgba(0,0,0,0.2)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                flexDirection: 'column'
                            }}>
                                <h3 style={{
                                    fontFamily: 'var(--font-sans)',
                                    color: '#fff',
                                    fontSize: '1.2rem',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.25em',
                                    fontWeight: 300
                                }}>
                                    {mood.name}
                                </h3>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <style jsx>{`
          @media (max-width: 768px) {
            div[style*="grid-template-columns"] {
              grid-template-columns: 1fr !important;
              height: auto !important;
            }
            div[style*="height: 100%"] {
              height: 200px !important;
            }
          }
        `}</style>
            </div>
        </section>
    );
}
