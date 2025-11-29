"use client";

import { useState, useEffect } from "react";

export default function GlitchText({ text, className = "" }: { text: string; className?: string }) {
    const [isGlitching, setIsGlitching] = useState(false);

    useEffect(() => {
        let timeout: NodeJS.Timeout;

        const triggerGlitch = () => {
            setIsGlitching(true);
            setTimeout(() => setIsGlitching(false), 200);

            const nextDelay = Math.random() * 5000 + 3000;
            timeout = setTimeout(triggerGlitch, nextDelay);
        };

        timeout = setTimeout(triggerGlitch, 3000);
        return () => clearTimeout(timeout);
    }, []);

    return (
        <span className={`relative inline-block ${className}`}>
            <span
                className={`absolute top-0 left-0 -ml-[2px] text-red-500 opacity-70 w-full h-full ${isGlitching ? "animate-glitch-1 block" : "hidden"}`}
                aria-hidden="true"
            >
                {text}
            </span>
            <span
                className={`absolute top-0 left-0 ml-[2px] text-blue-500 opacity-70 w-full h-full ${isGlitching ? "animate-glitch-2 block" : "hidden"}`}
                aria-hidden="true"
            >
                {text}
            </span>
            <span className="relative">{text}</span>
        </span>
    );
}
