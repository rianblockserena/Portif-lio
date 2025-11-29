"use client";

import { motion } from "framer-motion";
import { Code, Link as LinkIcon, Shield } from "lucide-react";

const experiences = [
    {
        role: "Desenvolvedor Python",
        company: "PET Computação",
        description: "Automação Python para processamento de dados brutos e sanitização.",
        icon: Code,
        date: "2020 - 2021",
    },
    {
        role: "Pesquisador Blockchain",
        company: "CNPq",
        description: "Análise de arquitetura de Identidade Autossoberana (SSI) e sistemas distribuídos.",
        icon: LinkIcon,
        date: "2021 - 2022",
    },
    {
        role: "Analista de QA",
        company: "Bridge",
        description: "Garantindo confiabilidade para infraestrutura crítica de saúde pública (e-SUS).",
        icon: Shield,
        date: "2022 - Presente",
    },
];

export default function ExperienceTimeline() {
    return (
        <div className="relative max-w-4xl mx-auto py-10 px-4">
            {/* Vertical Line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-emerald-primary/30 to-transparent transform -translate-x-1/2" />

            {experiences.map((exp, index) => (
                <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 }}
                    className={`relative flex flex-col md:flex-row items-center mb-16 last:mb-0 ${index % 2 === 0 ? "md:flex-row-reverse" : ""
                        }`}
                >
                    {/* Spacer for desktop alignment */}
                    <div className="hidden md:block w-1/2" />

                    {/* Icon */}
                    <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 flex items-center justify-center w-12 h-12 rounded-full bg-[#050a0a] border border-emerald-primary/50 text-emerald-primary z-10 shadow-[0_0_20px_rgba(16,185,129,0.2)]">
                        <exp.icon size={20} />
                    </div>

                    {/* Content Card */}
                    <div className={`w-full pl-20 md:pl-0 md:w-1/2 ${index % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16 md:text-left"}`}>
                        <div className="glass-panel p-6 rounded-xl hover:border-emerald-primary/30 transition-colors group">
                            <span className="text-mint-accent text-xs font-mono mb-2 block tracking-wider">{exp.date}</span>
                            <h3 className="text-xl font-bold text-white mb-1 group-hover:text-emerald-primary transition-colors">{exp.role}</h3>
                            <p className="text-teal-secondary text-sm font-medium mb-3">{exp.company}</p>
                            <p className="text-white/60 text-sm leading-relaxed">{exp.description}</p>
                        </div>
                    </div>
                </motion.div>
            ))}
        </div>
    );
}
