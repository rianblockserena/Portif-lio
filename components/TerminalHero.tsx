"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Terminal } from "lucide-react";

const TypewriterLine = ({ text, delay = 0, isOutput = false }: { text: string; delay?: number; isOutput?: boolean }) => {
    const [displayedText, setDisplayedText] = useState("");
    const [started, setStarted] = useState(false);

    useEffect(() => {
        const startTimeout = setTimeout(() => {
            setStarted(true);
        }, delay);

        return () => clearTimeout(startTimeout);
    }, [delay]);

    useEffect(() => {
        if (!started) return;

        let currentIndex = 0;
        const interval = setInterval(() => {
            currentIndex++;
            setDisplayedText(text.slice(0, currentIndex));

            if (currentIndex >= text.length) {
                clearInterval(interval);
            }
        }, 50); // Fixed speed for consistency, or keep random if preferred

        return () => clearInterval(interval);
    }, [started, text]);

    if (!started) return null;

    return (
        <div className={`mb-2 ${isOutput ? "text-mint-accent" : "text-white"}`}>
            <span className="opacity-50 mr-2">{isOutput ? "➜" : ">"}</span>
            {displayedText}
        </div>
    );
};

export default function TerminalHero() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="glass-panel w-full max-w-3xl rounded-lg overflow-hidden font-mono text-sm md:text-base mx-auto"
        >
            <div className="bg-white/5 px-4 py-2 flex items-center gap-2 border-b border-white/10">
                <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <div className="flex-1 text-center text-white/40 text-xs flex items-center justify-center gap-2">
                    <Terminal size={12} />
                    <span>rian@portfolio: ~</span>
                </div>
            </div>
            <div className="p-6 min-h-[300px] bg-black/20">
                <TypewriterLine text='Rian.skills --filter="automation"' delay={500} />
                <TypewriterLine text="Output: Cypress, Playwright, Appium loaded." delay={2500} isOutput />
                <TypewriterLine text="Rian.location" delay={4500} />
                <TypewriterLine text="Output: Brazil / Open to Remote" delay={6000} isOutput />

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 7.5, duration: 0.5 }}
                    className="mt-4"
                >
                    <span className="text-emerald-primary">root@portfolio</span>:<span className="text-blue-400">~</span>$ <motion.span
                        animate={{ opacity: [0, 1, 0] }}
                        transition={{ repeat: Infinity, duration: 0.8 }}
                        className="inline-block w-2 h-4 bg-mint-accent align-middle"
                    />
                </motion.div>
            </div>
        </motion.div>
    );
}
