'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

interface ProductCardProps {
    name: string;
    description: string;
    price: string;
    image: string;
    onClick?: () => void;
}

export default function ProductCard({ name, description, price, image, onClick }: ProductCardProps) {
    return (
        <motion.div
            whileHover="hover"
            initial="rest"
            animate="rest"
            onClick={onClick}
            style={{
                position: 'relative',
                cursor: 'pointer',
                background: '#fff',
                padding: '0',
                boxShadow: '0 20px 40px -10px rgba(0,0,0,0.1)', // Deep shadow
                transformStyle: 'preserve-3d',
            }}
            variants={{
                rest: { y: 0, boxShadow: '0 20px 40px -10px rgba(0,0,0,0.1)' },
                hover: { y: -10, boxShadow: '0 30px 60px -15px rgba(197, 179, 88, 0.15)' } // Slight gold glow on lift
            }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} // smooth easeOutQuint
        >
            {/* Image Container */}
            <div style={{ position: 'relative', height: '480px', overflow: 'hidden', background: '#f8f8f8' }}>

                {/* Main Image */}
                <motion.div
                    variants={{
                        rest: { scale: 1 },
                        hover: { scale: 1.05 }
                    }}
                    transition={{ duration: 1.2, ease: "easeOut" }} // Slow zoom
                    style={{ width: '100%', height: '100%', position: 'relative' }}
                >
                    <Image
                        src={image}
                        alt={name}
                        fill
                        style={{ objectFit: 'cover' }}
                        sizes="(max-width: 768px) 100vw, 33vw"
                    />
                </motion.div>

                {/* Smoke / Haze Overlay Effect */}
                <motion.div
                    variants={{
                        rest: { opacity: 0 },
                        hover: { opacity: 0.4 }
                    }}
                    transition={{ duration: 0.8 }}
                    style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'radial-gradient(circle at center, rgba(255,255,255,0.1) 0%, rgba(200,200,200,0.2) 100%)',
                        backdropFilter: 'blur(2px)',
                        pointerEvents: 'none'
                    }}
                />

                {/* Dynamic Smoke Ripple Simulation (Geometric blur moving) */}
                <motion.div
                    variants={{
                        rest: { opacity: 0, y: 50, scale: 0.8 },
                        hover: { opacity: 0.6, y: -50, scale: 1.2 }
                    }}
                    transition={{ duration: 2, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
                    style={{
                        position: 'absolute',
                        bottom: '-20%',
                        left: '10%',
                        width: '80%',
                        height: '60%',
                        backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.4) 0%, transparent 60%)',
                        filter: 'blur(40px)',
                        pointerEvents: 'none',
                        mixBlendMode: 'overlay'
                    }}
                />

            </div>

            {/* Info Block */}
            <div style={{ padding: '2rem', textAlign: 'center', background: 'var(--color-ivory)' }}>
                <h3 style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.6rem',
                    marginBottom: '0.5rem',
                    color: 'var(--color-charcoal)',
                    fontWeight: 400
                }}>
                    {name}
                </h3>
                <p style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.75rem',
                    color: 'var(--color-taupe)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.15em',
                    marginBottom: '1rem'
                }}>
                    {description}
                </p>
                <div style={{
                    display: 'inline-block',
                    borderTop: '1px solid var(--color-gold)',
                    paddingTop: '0.5rem',
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.1rem',
                    color: 'var(--color-charcoal)'
                }}>
                    {price}
                </div>
            </div>
        </motion.div>
    );
}
