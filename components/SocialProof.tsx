'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function SocialProof() {
    return (
        <section style={{ padding: '8rem 2rem', background: '#F2F0EB', textAlign: 'center' }}>
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                >
                    <p style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2rem, 3vw, 2.5rem)', fontStyle: 'italic', lineHeight: 1.4, marginBottom: '2rem', color: 'var(--color-charcoal)' }}>
                        "A fragrance that slows time. Vedisaah has completely transformed my evening meditation practice into something sacred."
                    </p>
                    <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.8rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--color-taupe)' }}>
                        Elena R. • verified buyer
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
