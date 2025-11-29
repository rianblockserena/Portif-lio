"use client";

import { motion } from "framer-motion";
import { GraduationCap, Calendar } from "lucide-react";
import Image from "next/image";

interface EducationCardProps {
    degree: string;
    institution: string;
    period: string;
    description?: string;
    delay?: number;
    logo?: string;
    logoClassName?: string;
}

export default function EducationCard({ degree, institution, period, description, delay = 0, logo, logoClassName }: EducationCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay, duration: 0.5 }}
            className="glass-panel p-6 rounded-xl border-l-4 border-l-emerald-primary hover:bg-white/5 transition-all group"
        >
            <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-emerald-primary/10 text-emerald-primary group-hover:bg-emerald-primary group-hover:text-white transition-colors">
                        <GraduationCap size={24} />
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-white group-hover:text-emerald-primary transition-colors">{degree}</h3>
                        <p className="text-teal-secondary font-medium">{institution}</p>
                    </div>
                </div>
                {logo && (
                    <div className={`relative w-12 h-12 opacity-80 group-hover:opacity-100 transition-opacity bg-white/5 rounded-lg p-1 ${logoClassName || ''}`}>
                        <Image src={logo} alt={`${institution} logo`} fill className="object-contain p-1" />
                    </div>
                )}
            </div>

            <div className="flex items-center gap-2 text-white/40 text-sm mt-4 mb-2">
                <Calendar size={14} />
                <span>{period}</span>
            </div>

            {description && (
                <p className="text-white/60 text-sm mt-2 pl-1 border-l border-white/10">
                    {description}
                </p>
            )}
        </motion.div>
    );
}
