"use client";

import { motion } from "framer-motion";

export default function Footer() {
    return (
        <footer className="relative z-40 bg-forest-primary border-t border-white/5">
            {/* Top gradient fade */}
            <div className="absolute inset-x-0 -top-32 h-32 bg-gradient-to-t from-forest-primary to-transparent pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24">
                {/* Main CTA */}
                <div className="text-center mb-16">
                    <motion.h3
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4 text-glow"
                    >
                        Ready to{" "}
                        <span className="text-neon-pine">Refresh?</span>
                    </motion.h3>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.15 }}
                        viewport={{ once: true }}
                        className="text-white/40 text-lg mb-8 max-w-md mx-auto"
                    >
                        Join the clarity revolution. Experience nature&apos;s engineering.
                    </motion.p>
                    <motion.a
                        href="#shop"
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        viewport={{ once: true }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="btn-glow relative inline-block px-10 py-4 rounded-full text-lg font-bold tracking-wider bg-forest-secondary/90 text-neon-pine"
                    >
                        <span className="relative z-10">Get the Starter Pack</span>
                    </motion.a>
                </div>

                {/* Footer grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12 pt-12 border-t border-white/5">
                    <div>
                        <span className="text-2xl font-extrabold text-white tracking-tighter">
                            SOL
                        </span>
                        <p className="text-xs text-white/30 mt-2 leading-relaxed">
                            Botanical-Tech Clarity
                            <br />
                            Since 2024
                        </p>
                    </div>
                    <div>
                        <h4 className="text-xs font-semibold text-white/50 tracking-[0.2em] uppercase mb-4">
                            Explore
                        </h4>
                        <ul className="space-y-2">
                            {["Origin", "Extraction", "Clarity", "Shop"].map((link) => (
                                <li key={link}>
                                    <a
                                        href={`#${link.toLowerCase()}`}
                                        className="text-sm text-white/30 hover:text-neon-pine transition-colors duration-300"
                                    >
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-xs font-semibold text-white/50 tracking-[0.2em] uppercase mb-4">
                            Company
                        </h4>
                        <ul className="space-y-2">
                            {["About", "Careers", "Press", "Contact"].map((link) => (
                                <li key={link}>
                                    <a
                                        href="#"
                                        className="text-sm text-white/30 hover:text-neon-pine transition-colors duration-300"
                                    >
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-xs font-semibold text-white/50 tracking-[0.2em] uppercase mb-4">
                            Connect
                        </h4>
                        <ul className="space-y-2">
                            {["Instagram", "Twitter", "YouTube", "Discord"].map((link) => (
                                <li key={link}>
                                    <a
                                        href="#"
                                        className="text-sm text-white/30 hover:text-neon-pine transition-colors duration-300"
                                    >
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="flex flex-col sm:flex-row items-center justify-between pt-8 border-t border-white/5 gap-4">
                    <p className="text-xs text-white/20 tracking-wide">
                        &copy; {new Date().getFullYear()} SOL Industries. All rights reserved.
                    </p>
                    <div className="flex gap-6">
                        {["Privacy", "Terms", "Cookies"].map((link) => (
                            <a
                                key={link}
                                href="#"
                                className="text-xs text-white/20 hover:text-white/50 transition-colors"
                            >
                                {link}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
