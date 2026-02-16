"use client";


import { motion, useTransform, useScroll, MotionValue } from "framer-motion";

interface StorySectionProps {
    headline: string;
    subheadline: string;
    scrollYProgress: MotionValue<number>;
    startPercent: number;
    endPercent: number;
    accent?: "pine" | "cyan";
    align?: "left" | "right" | "center";
    index: number;
}

export default function StorySection({
    headline,
    subheadline,
    scrollYProgress,
    startPercent,
    endPercent,
    accent = "pine",
    align = "center",
    index,
}: StorySectionProps) {
    const fadeStart = startPercent;
    const fadeInEnd = startPercent + (endPercent - startPercent) * 0.25;
    const fadeOutStart = endPercent - (endPercent - startPercent) * 0.25;
    const fadeEnd = endPercent;

    const opacity = useTransform(
        scrollYProgress,
        [fadeStart, fadeInEnd, fadeOutStart, fadeEnd],
        [0, 1, 1, 0]
    );

    const y = useTransform(
        scrollYProgress,
        [fadeStart, fadeInEnd, fadeOutStart, fadeEnd],
        [60, 0, 0, -60]
    );

    const scale = useTransform(
        scrollYProgress,
        [fadeStart, fadeInEnd, fadeOutStart, fadeEnd],
        [0.95, 1, 1, 0.95]
    );

    const blurAmount = useTransform(
        scrollYProgress,
        [fadeStart, fadeInEnd, fadeOutStart, fadeEnd],
        [8, 0, 0, 8]
    );

    const filterBlur = useTransform(blurAmount, (v) => `blur(${v}px)`);

    const accentColor = accent === "pine" ? "#00FF94" : "#A6F0FF";

    const alignClasses = {
        left: "items-start text-left",
        right: "items-end text-right",
        center: "items-center text-center",
    };

    return (
        <motion.div
            style={{ opacity, y, scale }}
            className={`fixed inset-0 z-20 flex flex-col justify-center ${alignClasses[align]} pointer-events-none px-8 md:px-16 lg:px-24`}
        >
            <motion.div
                className="max-w-3xl"
                style={{
                    filter: filterBlur,
                }}
            >
                {/* Section indicator */}
                <motion.div
                    className="flex items-center gap-3 mb-6"
                    style={{ opacity }}
                >
                    <span
                        className="block w-8 h-px"
                        style={{ backgroundColor: accentColor }}
                    />
                    <span
                        className="text-xs font-semibold tracking-[0.3em] uppercase"
                        style={{ color: accentColor }}
                    >
                        {String(index).padStart(2, "0")}
                    </span>
                </motion.div>

                {/* Headline */}
                <h2
                    className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[0.95] mb-6 text-glow"
                    style={{ color: "rgba(255,255,255,0.95)" }}
                >
                    {headline.split(" ").map((word, i) => (
                        <span key={i} className="inline-block mr-[0.25em]">
                            {i === headline.split(" ").length - 1 ? (
                                <span style={{ color: accentColor }}>{word}</span>
                            ) : (
                                word
                            )}
                        </span>
                    ))}
                </h2>

                {/* Subheadline */}
                <p className="text-base sm:text-lg md:text-xl text-white/50 font-light leading-relaxed max-w-xl tracking-wide">
                    {subheadline}
                </p>

                {/* Decorative accent line */}
                <motion.div
                    className="mt-8 h-px w-24 rounded-full"
                    style={{
                        background: `linear-gradient(90deg, ${accentColor}, transparent)`,
                        opacity,
                    }}
                />
            </motion.div>
        </motion.div>
    );
}
