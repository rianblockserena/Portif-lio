"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function PythonVisualizer() {
    const [lines, setLines] = useState<string[]>([]);

    const codeSnippets = [
        "import pandas as pd",
        "df = pd.read_csv('data.csv')",
        "df.dropna(inplace=True)",
        "print(df.describe())",
        "def process_data(data):",
        "  return data.apply(clean)",
        "result = process_data(df)",
        "> Processing complete.",
        "> Data quality: 99.9%"
    ];

    useEffect(() => {
        let currentIndex = 0;
        const interval = setInterval(() => {
            if (currentIndex < codeSnippets.length) {
                setLines(prev => [...prev.slice(-5), codeSnippets[currentIndex]]);
                currentIndex++;
            } else {
                currentIndex = 0;
                setLines([]);
            }
        }, 800);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="relative w-full h-48 bg-[#0f172a] rounded-lg overflow-hidden border border-white/10 font-mono text-xs p-4">
            <div className="absolute top-0 left-0 right-0 h-6 bg-white/5 flex items-center px-2 gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
            </div>

            <div className="mt-4 space-y-1">
                {lines.map((line, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className={`${line.startsWith(">") ? "text-emerald-400" : "text-blue-300"}`}
                    >
                        <span className="text-white/20 mr-2">$</span>
                        {line}
                    </motion.div>
                ))}
                <motion.div
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ repeat: Infinity, duration: 0.8 }}
                    className="w-2 h-4 bg-emerald-primary/50 inline-block align-middle ml-1"
                />
            </div>
        </div>
    );
}
