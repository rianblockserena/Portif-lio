import { projects } from "@/data/projects";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Layers, Cpu, Code2, Code } from "lucide-react";
import { motion } from "framer-motion";
import Footer from "@/components/Footer";
import BlockchainVisualizer from "@/components/BlockchainVisualizer";
import PythonVisualizer from "@/components/PythonVisualizer";

// Correctly typing params for Next.js 15
export async function generateStaticParams() {
    return projects.map((project) => ({
        slug: project.slug,
    }));
}

export default async function ProjectPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const project = projects.find((p) => p.slug === slug);

    if (!project) {
        notFound();
    }

    const renderVisualizer = () => {
        if (project.slug === "pesquisa-blockchain") {
            return (
                <div className="mb-12">
                    <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                        <Cpu className="text-emerald-primary" />
                        Visualização da Rede
                    </h2>
                    <BlockchainVisualizer />
                </div>
            );
        }
        if (project.slug === "sanitizacao-dados") {
            return (
                <div className="mb-12">
                    <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                        <Code2 className="text-emerald-primary" />
                        Processamento de Dados
                    </h2>
                    <PythonVisualizer />
                </div>
            );
        }
        return null;
    };

    return (
        <main className="min-h-screen flex flex-col">
            <div className="flex-grow p-4 md:p-8 max-w-5xl mx-auto w-full">
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 text-white/50 hover:text-emerald-primary transition-colors mb-8 group"
                >
                    <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                    Voltar para Home
                </Link>

                <header className="mb-12">
                    <div className="inline-block px-4 py-1.5 rounded-full bg-emerald-primary/10 border border-emerald-primary/20 text-emerald-primary text-sm font-medium backdrop-blur-sm mb-4">
                        Project Case Study
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">{project.title}</h1>
                    <div className="flex flex-wrap gap-2 mb-6">
                        {project.tags.map((tag) => (
                            <span key={tag} className="px-3 py-1 rounded-full bg-emerald-primary/10 text-emerald-primary border border-emerald-primary/20 text-sm">
                                {tag}
                            </span>
                        ))}
                    </div>
                    <p className="text-xl text-white/70 leading-relaxed max-w-3xl">
                        {project.fullDescription}
                    </p>
                </header>

                {/* Visualizer Section */}
                {renderVisualizer()}

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
                    <div className="lg:col-span-2 space-y-8">
                        <div className="glass-panel p-8 rounded-2xl">
                            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                                <CheckCircle2 className="text-emerald-primary" /> Principais Funcionalidades
                            </h2>
                            <ul className="space-y-4">
                                {project.features.map((feature, index) => (
                                    <li key={index} className="flex items-start gap-3 text-white/80">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-primary mt-2.5 flex-shrink-0" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="glass-panel p-8 rounded-2xl">
                            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                                <Layers className="text-teal-secondary" /> Desafios & Soluções
                            </h2>
                            <ul className="space-y-4">
                                {project.challenges.map((challenge, index) => (
                                    <li key={index} className="flex items-start gap-3 text-white/80">
                                        <span className="w-1.5 h-1.5 rounded-full bg-teal-secondary mt-2.5 flex-shrink-0" />
                                        {challenge}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <div className="space-y-8">
                        <div className="glass-panel p-6 rounded-xl">
                            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                                <Code size={20} className="text-mint-accent" /> Tech Stack
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {project.stack.map((tech) => (
                                    <span
                                        key={tech}
                                        className="px-3 py-1.5 rounded-md bg-white/5 border border-white/10 text-sm text-mint-accent"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="p-6 rounded-xl bg-gradient-to-br from-emerald-primary/20 to-teal-secondary/20 border border-emerald-primary/30">
                            <h3 className="text-lg font-bold text-white mb-2">Role</h3>
                            <p className="text-white/70 mb-4">QA Analyst & Automation Engineer</p>

                            <h3 className="text-lg font-bold text-white mb-2">Timeline</h3>
                            <p className="text-white/70">Duration: 6 months</p>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </main>
    );
}
