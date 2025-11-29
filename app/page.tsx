import { projects } from "@/data/projects";
import Image from "next/image";
import EducationCard from "@/components/EducationCard";
import Footer from "@/components/Footer";
import TerminalHero from "@/components/TerminalHero";
import ProjectCard from "@/components/ProjectCard";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import BugHunter from "@/components/BugHunter";
import GlitchText from "@/components/GlitchText";
import ProfileImage from "@/components/ProfileImage";
import { Github, Linkedin, Mail } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen p-4 md:p-8 overflow-x-hidden">
      <BugHunter />

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto pt-10 pb-20 lg:pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <ProfileImage />

            <div>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight mb-4">
                <GlitchText text="Rian Block Serena" />
              </h1>

              <div className="inline-block px-6 py-2 rounded-full bg-emerald-primary/20 border border-emerald-primary/30 text-emerald-primary text-lg font-bold backdrop-blur-md shadow-[0_0_15px_rgba(16,185,129,0.3)]">
                QA Analyst (Web e Mobile) & Blockchain Researcher
              </div>
            </div>

            <p className="text-xl text-white/70 max-w-lg leading-relaxed">
              Garantindo confiabilidade para infraestrutura crítica de saúde pública (e-SUS) e sistemas descentralizados.
            </p>

            <div className="flex gap-4 pt-2">
              <SocialButton icon={Github} href="https://github.com/rianblockserena" />
              <SocialButton icon={Linkedin} href="https://www.linkedin.com/in/rianserena" />
              <SocialButton icon={Mail} href="mailto:rianserena@gmail.com" />
            </div>

            <div className="pt-8 border-t border-white/5">
              <h3 className="text-xs font-mono text-emerald-primary/70 mb-4 uppercase tracking-widest">Core Stack</h3>
              <div className="flex flex-wrap gap-2">
                {["Cypress", "Playwright", "Appium", "Python", "TypeScript", "SQL", "CI/CD"].map(skill => (
                  <span key={skill} className="px-3 py-1.5 rounded-md bg-white/5 border border-white/10 text-sm hover:bg-white/10 hover:border-emerald-primary/30 transition-all cursor-default">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="relative mt-10 lg:mt-0">
            <div className="absolute -inset-4 bg-emerald-primary/20 blur-3xl rounded-full opacity-20 animate-pulse" />
            <TerminalHero />
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="max-w-7xl mx-auto py-20">
        <div className="flex items-center gap-4 mb-12">
          <div className="h-px bg-gradient-to-r from-transparent via-emerald-primary/50 to-transparent flex-1" />
          <h2 className="text-3xl font-bold text-center whitespace-nowrap">Projetos em Destaque</h2>
          <div className="h-px bg-gradient-to-r from-transparent via-emerald-primary/50 to-transparent flex-1" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard
              key={project.slug}
              slug={project.slug}
              title={project.title}
              description={project.description}
              tags={project.tags}
            />
          ))}
        </div>
      </section>

      {/* Experience Section */}
      <section className="max-w-7xl mx-auto py-20">
        <div className="flex items-center gap-4 mb-12">
          <div className="h-px bg-gradient-to-r from-transparent via-emerald-primary/50 to-transparent flex-1" />
          <h2 className="text-3xl font-bold text-center whitespace-nowrap">Jornada Profissional</h2>
          <div className="h-px bg-gradient-to-r from-transparent via-emerald-primary/50 to-transparent flex-1" />
        </div>
        <ExperienceTimeline />
      </section>

      {/* Education Section */}
      <section className="max-w-4xl mx-auto py-20 px-4">
        <div className="flex items-center gap-4 mb-12">
          <div className="h-px bg-gradient-to-r from-transparent via-emerald-primary/50 to-transparent flex-1" />
          <h2 className="text-3xl font-bold text-center whitespace-nowrap">Formação Acadêmica</h2>
          <div className="h-px bg-gradient-to-r from-transparent via-emerald-primary/50 to-transparent flex-1" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <EducationCard
            degree="Ciência da Computação"
            institution="Universidade Federal de Santa Catarina (UFSC)"
            period="01/2021 - 12/2025"
            delay={0.1}
            logo="/ufsc-logo.png"
          />
          <EducationCard
            degree="Inteligência Artificial"
            institution="Sapienza Università di Roma"
            period="01/2025 (Intercâmbio)"
            description="Programa de intercâmbio focado em IA e sistemas avançados."
            delay={0.2}
            logo="/sapienza-logo-v2.png"
            logoClassName="bg-white/90"
          />
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </main>
  );
}

function SocialButton({ icon: Icon, href }: { icon: any, href: string }) {
  return (
    <a href={href} className="p-3 rounded-full bg-white/5 hover:bg-emerald-primary hover:text-white transition-all duration-300 border border-white/10 hover:border-emerald-primary/50 group hover:scale-110 hover:shadow-[0_0_15px_rgba(16,185,129,0.4)]">
      <Icon size={20} className="text-white/70 group-hover:text-white" />
    </a>
  );
}
