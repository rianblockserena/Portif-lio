"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function BlockchainVisualizer() {
    const [nodes, setNodes] = useState<{ x: number; y: number }[]>([]);

    useEffect(() => {
        // Generate random nodes
        const newNodes = Array.from({ length: 6 }).map(() => ({
            x: Math.random() * 80 + 10, // 10% to 90%
            y: Math.random() * 80 + 10,
        }));
        setNodes(newNodes);
    }, []);

    return (
        <div className="relative w-full h-48 bg-black/20 rounded-lg overflow-hidden border border-white/5">
            <div className="absolute inset-0 flex items-center justify-center">
                <svg className="w-full h-full">
                    {nodes.map((node, i) => (
                        nodes.map((otherNode, j) => {
                            if (i >= j) return null;
                            return (
                                <motion.line
                                    key={`${i}-${j}`}
                                    x1={`${node.x}%`}
                                    y1={`${node.y}%`}
                                    x2={`${otherNode.x}%`}
                                    y2={`${otherNode.y}%`}
                                    stroke="rgba(16, 185, 129, 0.2)"
                                    strokeWidth="1"
                                    initial={{ pathLength: 0, opacity: 0 }}
                                    animate={{ pathLength: 1, opacity: 1 }}
                                    transition={{ duration: 1.5, delay: 0.5 }}
                                />
                            );
                        })
                    ))}
                </svg>
            </div>

            {nodes.map((node, i) => (
                <motion.div
                    key={i}
                    className="absolute w-3 h-3 bg-emerald-primary rounded-full shadow-[0_0_10px_rgba(16,185,129,0.5)]"
                    style={{ left: `${node.x}%`, top: `${node.y}%`, marginLeft: "-6px", marginTop: "-6px" }}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                >
                    <motion.div
                        className="absolute inset-0 bg-emerald-primary rounded-full"
                        animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                        transition={{ repeat: Infinity, duration: 2, delay: i * 0.2 }}
                    />
                </motion.div>
            ))}

            <div className="absolute bottom-2 right-2 text-[10px] font-mono text-emerald-primary/50">
                BLOCKCHAIN_NET_V1.0
            </div>
        </div>
    );
}
