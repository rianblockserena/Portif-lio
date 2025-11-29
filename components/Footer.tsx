"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import confetti from "canvas-confetti";

export default function Footer() {
    const footerRef = useRef<HTMLElement>(null);
    const [hasTriggered, setHasTriggered] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting && !hasTriggered) {
                        setHasTriggered(true);
                        triggerConfetti();
                    }
                });
            },
            { threshold: 0.5 }
        );

        if (footerRef.current) {
            observer.observe(footerRef.current);
        }

        return () => observer.disconnect();
    }, [hasTriggered]);

    const triggerConfetti = () => {
        const duration = 3000;
        const end = Date.now() + duration;

        (function frame() {
            confetti({
                particleCount: 2,
                angle: 60,
                spread: 55,
                origin: { x: 0, y: 1 },
                colors: ['#10b981', '#34d399', '#059669'],
                drift: 0,
                gravity: 1.2,
                scalar: 0.8,
                ticks: 300
            });
            confetti({
                particleCount: 2,
                angle: 120,
                spread: 55,
                origin: { x: 1, y: 1 },
                colors: ['#10b981', '#34d399', '#059669'],
                drift: 0,
                gravity: 1.2,
                scalar: 0.8,
                ticks: 300
            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        })();
    };

    return (
        <footer ref={footerRef} className="relative max-w-7xl mx-auto py-12 text-center border-t border-white/5 overflow-hidden">
            <div className="flex items-center justify-center gap-2 text-white/60 text-sm md:text-base font-medium">
                <span>Desenvolvido e testado com</span>
                <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                    className="text-emerald-primary"
                >
                    <Heart size={16} fill="currentColor" />
                </motion.div>
                <span>por Rian Block Serena</span>
            </div>
            <p className="text-xs font-mono opacity-30 mt-2">© 2025 All rights reserved</p>
        </footer>
    );
}
