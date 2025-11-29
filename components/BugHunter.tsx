"use client";

import { useEffect, useState } from "react";
import confetti from "canvas-confetti";
import { motion, AnimatePresence } from "framer-motion";
import { Bug, X } from "lucide-react";

const KONAMI_CODE = [
    "ArrowUp", "ArrowUp",
    "ArrowDown", "ArrowDown",
    "ArrowLeft", "ArrowRight",
    "ArrowLeft", "ArrowRight",
    "b", "a"
];

export default function BugHunter() {
    const [input, setInput] = useState<string[]>([]);
    const [found, setFound] = useState(false);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            const newItem = e.key;
            setInput((prev) => {
                const newHistory = [...prev, newItem].slice(-KONAMI_CODE.length);
                if (JSON.stringify(newHistory) === JSON.stringify(KONAMI_CODE)) {
                    setFound(true);
                    confetti({
                        particleCount: 150,
                        spread: 70,
                        origin: { y: 0.6 },
                        colors: ['#10b981', '#34d399', '#059669']
                    });
                }
                return newHistory;
            });
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, []);

    return (
        <AnimatePresence>
            {found && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
                    onClick={() => setFound(false)}
                >
                    <motion.div
                        initial={{ scale: 0.8, y: 20 }}
                        animate={{ scale: 1, y: 0 }}
                        exit={{ scale: 0.8, y: 20 }}
                        className="glass-panel p-8 rounded-2xl max-w-md text-center border-emerald-primary/50 shadow-[0_0_50px_rgba(16,185,129,0.3)] relative"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            onClick={() => setFound(false)}
                            className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors"
                        >
                            <X size={20} />
                        </button>

                        <div className="w-20 h-20 bg-emerald-primary/20 rounded-full flex items-center justify-center mx-auto mb-6 text-emerald-primary animate-pulse">
                            <Bug size={40} />
                        </div>
                        <h2 className="text-3xl font-bold text-white mb-2">Bug Found!</h2>
                        <p className="text-white/70 mb-6">
                            Você encontrou o bug! Você tem o olho de um Engenheiro de QA.
                        </p>
                        <button
                            onClick={() => setFound(false)}
                            className="px-6 py-2 bg-emerald-primary text-white rounded-full font-bold hover:bg-emerald-600 transition-colors shadow-lg shadow-emerald-primary/20"
                        >
                            Close Ticket
                        </button>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
