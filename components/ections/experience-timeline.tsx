// src/components/sections/experience-timeline.tsx
"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

const EXPERIENCES = [
  {
    id: "giggle",
    company: "Giggle Bot",
    role: "Lead Developer / Founder",
    period: "2024 - Present",
    desc: "Desenvolvimento de um ecossistema de bots para Discord com foco em automação de vendas e sistemas anti-fraude usando Machine Learning.",
  },
  {
    id: "saas",
    company: "SaaS Platform",
    role: "Full Stack Engineer",
    period: "2025",
    desc: "Arquitetura de plataforma de hospedagem inspirada em Pterodactyl, utilizando Docker e Node.js para gestão de instâncias.",
  },
  {
    id: "cyber",
    company: "Cyber Security Lab",
    role: "Security Student",
    period: "2026",
    desc: "Estudos avançados em Pentest, análise de vulnerabilidades e implementação de padrões LGPD em aplicações corporativas.",
  },
];

export function ExperienceTimeline() {
  const [active, setActive] = useState(EXPERIENCES[0]);

  return (
    <div className="py-20">
      <h2 className="text-center text-brand font-medium mb-12 text-2xl tracking-tighter">
        My Timeline
      </h2>

      {/* Barra da Timeline */}
      <div className="flex flex-wrap justify-center gap-4 mb-16 relative">
        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-zinc-800 -z-10" />
        {EXPERIENCES.map((exp) => (
          <button
            key={exp.id}
            onClick={() => setActive(exp)}
            className={`px-8 py-3 rounded-full border transition-all text-sm font-medium ${
              active.id === exp.id
                ? "bg-brand border-brand text-black"
                : "bg-dark border-zinc-800 text-zinc-500 hover:border-zinc-600"
            }`}
          >
            {exp.company}
          </button>
        ))}
      </div>

      {/* Conteúdo Detalhado */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="max-w-3xl mx-auto space-y-4"
        >
          <div className="flex justify-between items-end border-b border-zinc-800 pb-4">
            <div>
              <h3 className="text-3xl font-bold text-white tracking-tight">
                {active.role}
              </h3>
              <p className="text-brand font-mono text-sm uppercase">
                {active.company}
              </p>
            </div>
            <span className="text-zinc-500 text-sm mb-1">{active.period}</span>
          </div>
          <p className="text-zinc-400 leading-relaxed text-lg">{active.desc}</p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
