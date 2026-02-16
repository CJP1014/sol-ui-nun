"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { motion, useMotionValue, useTransform, MotionValue } from "framer-motion";
import StorySection from "./StorySection";

const TOTAL_FRAMES = 200;
const FRAME_PATH = "/frames/ezgif-frame-";

function getFrameSrc(index: number): string {
    const num = String(Math.min(Math.max(index + 1, 1), TOTAL_FRAMES)).padStart(3, "0");
    return `${FRAME_PATH}${num}.jpg`;
}

export default function ScrollSequence() {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [imagesLoaded, setImagesLoaded] = useState(0);
    const [allLoaded, setAllLoaded] = useState(false);
    const currentFrameRef = useRef(0);
    const imagesRef = useRef<HTMLImageElement[]>([]);

    // Motion value for scroll progress (0-1) — drives text animations
    const scrollProgress = useMotionValue(0);

    // Preload all images
    useEffect(() => {
        const images: HTMLImageElement[] = [];
        let loaded = 0;

        for (let i = 0; i < TOTAL_FRAMES; i++) {
            const img = new Image();
            img.src = getFrameSrc(i);
            img.onload = () => {
                loaded++;
                setImagesLoaded(loaded);
                if (loaded === TOTAL_FRAMES) {
                    setAllLoaded(true);
                }
            };
            img.onerror = () => {
                console.warn(`Failed to load frame ${i + 1}`);
                loaded++;
                setImagesLoaded(loaded);
                if (loaded === TOTAL_FRAMES) {
                    setAllLoaded(true);
                }
            };
            images.push(img);
        }

        imagesRef.current = images;
    }, []);

    // Draw a specific frame index onto the canvas
    const drawFrame = useCallback((frameIndex: number) => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const img = imagesRef.current[frameIndex];
        if (!img || !img.complete || !img.naturalWidth) return;

        // Resize canvas to match viewport (handles DPR)
        const dpr = window.devicePixelRatio || 1;
        const w = window.innerWidth;
        const h = window.innerHeight;

        if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
            canvas.width = w * dpr;
            canvas.height = h * dpr;
            canvas.style.width = w + "px";
            canvas.style.height = h + "px";
        }

        // Reset transform and clear
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);

        // Draw image with "cover" sizing
        const imgRatio = img.naturalWidth / img.naturalHeight;
        const canvasRatio = w / h;
        let drawW: number, drawH: number, drawX: number, drawY: number;

        if (canvasRatio > imgRatio) {
            drawW = w;
            drawH = w / imgRatio;
            drawX = 0;
            drawY = (h - drawH) / 2;
        } else {
            drawH = h;
            drawW = h * imgRatio;
            drawX = (w - drawW) / 2;
            drawY = 0;
        }

        ctx.drawImage(img, drawX, drawY, drawW, drawH);
    }, []);

    // Scroll handler — compute progress, pick frame, draw
    useEffect(() => {
        let ticking = false;

        const onScroll = () => {
            if (!ticking) {
                ticking = true;
                requestAnimationFrame(() => {
                    const container = containerRef.current;
                    if (!container) { ticking = false; return; }

                    const rect = container.getBoundingClientRect();
                    const scrollable = container.offsetHeight - window.innerHeight;
                    if (scrollable <= 0) { ticking = false; return; }

                    const progress = Math.max(0, Math.min(1, -rect.top / scrollable));
                    scrollProgress.set(progress);

                    const frameIndex = Math.min(
                        Math.max(0, Math.floor(progress * (TOTAL_FRAMES - 1))),
                        TOTAL_FRAMES - 1
                    );

                    if (frameIndex !== currentFrameRef.current) {
                        currentFrameRef.current = frameIndex;
                        drawFrame(frameIndex);
                    }

                    ticking = false;
                });
            }
        };

        window.addEventListener("scroll", onScroll, { passive: true });
        // Initial call
        onScroll();

        return () => window.removeEventListener("scroll", onScroll);
    }, [drawFrame, scrollProgress]);

    // Draw first frame when all images are loaded
    useEffect(() => {
        if (allLoaded) {
            drawFrame(0);
        }
    }, [allLoaded, drawFrame]);

    // Redraw on resize
    useEffect(() => {
        const onResize = () => drawFrame(currentFrameRef.current);
        window.addEventListener("resize", onResize);
        return () => window.removeEventListener("resize", onResize);
    }, [drawFrame]);

    const storySections = [
        {
            headline: "Head Clearing Freshness.",
            subheadline: "The essence of the pine forest, captured in a can.",
            startPercent: 0.0,
            endPercent: 0.15,
            accent: "pine" as const,
            align: "center" as const,
        },
        {
            headline: "Harvested for Clarity.",
            subheadline:
                "Only the youngest pine buds, selected for maximum terpene preservation.",
            startPercent: 0.15,
            endPercent: 0.4,
            accent: "cyan" as const,
            align: "left" as const,
        },
        {
            headline: "Cryogenic Extraction Technology.",
            subheadline:
                "Flash-frozen freshness delivered straight to your neural pathways.",
            startPercent: 0.4,
            endPercent: 0.65,
            accent: "pine" as const,
            align: "right" as const,
        },
        {
            headline: "Awaken Your Mind.",
            subheadline:
                "A sip that cuts through the noise. Pure focus, zero distraction.",
            startPercent: 0.65,
            endPercent: 0.85,
            accent: "cyan" as const,
            align: "left" as const,
        },
        {
            headline: "Drink the Forest.",
            subheadline: "",
            startPercent: 0.85,
            endPercent: 1.0,
            accent: "pine" as const,
            align: "center" as const,
        },
    ];

    return (
        <>
            {/* Loading overlay */}
            {!allLoaded && (
                <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-forest-primary">
                    <div className="relative mb-6">
                        <div className="w-20 h-20 rounded-full border-2 border-white/10 flex items-center justify-center">
                            <span className="text-xl font-bold text-neon-pine">
                                {Math.round((imagesLoaded / TOTAL_FRAMES) * 100)}
                            </span>
                        </div>
                        <svg className="absolute inset-0 -rotate-90" viewBox="0 0 80 80">
                            <circle
                                cx="40"
                                cy="40"
                                r="38"
                                fill="none"
                                stroke="#00FF94"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeDasharray={`${(imagesLoaded / TOTAL_FRAMES) * 238.76} 238.76`}
                                className="transition-all duration-300"
                            />
                        </svg>
                    </div>
                    <p className="text-sm text-white/40 tracking-[0.3em] uppercase font-medium">
                        Loading Experience
                    </p>
                </div>
            )}

            {/* FIXED canvas — always covers viewport */}
            <canvas
                ref={canvasRef}
                className="fixed top-0 left-0 w-screen h-screen z-10"
                style={{
                    display: allLoaded ? "block" : "none",
                }}
            />

            {/* Gradient overlay for text readability */}
            <div
                className="fixed inset-0 pointer-events-none"
                style={{
                    background:
                        "linear-gradient(180deg, rgba(3,20,10,0.35) 0%, transparent 25%, transparent 65%, rgba(3,20,10,0.45) 100%)",
                    zIndex: 15,
                }}
            />

            {/* Scroll container — drives the scroll distance */}
            <div ref={containerRef} className="relative" style={{ height: "500vh" }}>
                {/* Story sections (text overlays) */}
                {storySections.map((section, i) => (
                    <StorySection
                        key={i}
                        index={i + 1}
                        headline={section.headline}
                        subheadline={section.subheadline}
                        scrollYProgress={scrollProgress}
                        startPercent={section.startPercent}
                        endPercent={section.endPercent}
                        accent={section.accent}
                        align={section.align}
                    />
                ))}

                {/* CTA overlay for last section */}
                <CTAOverlay scrollYProgress={scrollProgress} />
            </div>
        </>
    );
}

// CTA component for the final section
function CTAOverlay({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
    const opacity = useTransform(scrollYProgress, [0.88, 0.93, 0.98, 1], [0, 1, 1, 1]);
    const y = useTransform(scrollYProgress, [0.88, 0.93], [40, 0]);
    const scale = useTransform(scrollYProgress, [0.88, 0.93], [0.9, 1]);

    return (
        <motion.div
            style={{ opacity, y, scale }}
            className="fixed inset-0 z-30 flex items-center justify-center pointer-events-none"
        >
            <div className="text-center pointer-events-auto">
                <motion.a
                    href="#shop"
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    className="btn-glow relative inline-block px-10 py-4 rounded-full text-lg font-bold tracking-wider bg-forest-secondary/90"
                    style={{ color: "#00FF94" }}
                >
                    <span className="relative z-10 flex items-center gap-3">
                        <span>Get the Starter Pack</span>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </span>
                </motion.a>
            </div>
        </motion.div>
    );
}
