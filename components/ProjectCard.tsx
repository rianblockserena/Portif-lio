"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

interface ProjectCardProps {
    slug: string;
    title: string;
    description: string;
    tags: string[];
    link?: string;
    logo?: string;
}

export default function ProjectCard({ slug, title, description, tags, logo }: ProjectCardProps) {
    return (
        <Link href={`/projects/${slug}`} className="block h-full">
            <motion.div
                whileHover={{ scale: 1.02 }}
                className="glass-panel p-6 rounded-xl relative group transition-all duration-300 flex flex-col h-full overflow-hidden hover:border-emerald-primary/50 hover:shadow-[0_0_20px_rgba(16,185,129,0.2)]"
            >
                <div className="relative z-10 flex flex-col h-full">
                    <div className="flex justify-between items-start mb-2">
                        <h3 className="text-xl font-bold text-emerald-primary group-hover:text-mint-accent transition-colors">{title}</h3>
                        {logo && (
                            <div className="relative w-16 h-8 opacity-80 group-hover:opacity-100 transition-opacity">
                                <Image src={logo} alt={`${title} logo`} fill className="object-contain" />
                            </div>
                        )}
                    </div>

                    <p className="text-white/70 mb-4 flex-grow text-sm leading-relaxed">{description}</p>

                    <div className="flex flex-wrap gap-2 mb-4">
                        {tags.map((tag) => (
                            <span key={tag} className="px-2 py-1 text-xs rounded-md bg-teal-secondary/20 text-mint-accent border border-teal-secondary/30">
                                {tag}
                            </span>
                        ))}
                    </div>

                    <div className="mt-auto pt-4 border-t border-white/10 flex items-center text-emerald-primary font-medium text-sm gap-2 opacity-80 group-hover:opacity-100 transition-opacity">
                        Ver Detalhes <ExternalLink size={14} />
                    </div>
                </div>
            </motion.div>
        </Link>
    );
}
