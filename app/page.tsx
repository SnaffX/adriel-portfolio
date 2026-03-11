"use client";

import { motion } from "framer-motion";
import {
  Bot,
  Cpu,
  Database,
  ExternalLink,
  Github,
  Linkedin,
  Lock,
  Mail,
  Monitor,
  Send,
  Server,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";

// Animações reutilizáveis
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
} as any;

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const PROJECT_LINKS = {
  venix: "https://venix.cloud",
  giggle: "https://gigglesolutions.com",
};

const handleRedirect = (project: keyof typeof PROJECT_LINKS) => {
  window.open(PROJECT_LINKS[project], "_blank", "noopener,noreferrer");
};

function ProjectsSection() {
  return (
    <section id="projetos" className="space-y-12">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInUp}
        className="text-center md:text-left"
      >
        <h3 className="text-3xl font-bold text-white tracking-tight">
          Projetos em Destaque
        </h3>
        <p className="text-zinc-400 mt-2 text-sm max-w-2xl">
          Arquiteturas complexas projetadas para alta disponibilidade e
          segurança, construídas do zero até a produção.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-8">
        {/* Card: Venix Cloud */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeInUp}
          className="group relative overflow-hidden bg-[#0a0a0a] border border-zinc-800/50 rounded-3xl p-8 md:p-10 transition-colors hover:border-purple-500/30"
        >
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-600/5 blur-[120px] rounded-full pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row gap-10">
            <div className="flex-1 space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center text-purple-400 border border-purple-500/20">
                  <Server className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-2xl font-bold text-white">Venix Cloud</h4>
                  <span className="text-purple-400 text-sm font-medium">
                    SaaS & Infraestrutura de Hospedagem Edge
                  </span>
                </div>
              </div>

              <div className="text-zinc-400 text-sm leading-relaxed space-y-4">
                <p>
                  Plataforma SaaS para hospedagem e gerenciamento de aplicações,
                  bots, servidores de jogos e banco de dados, inspirada em
                  arquiteturas de ponta como AWS. A Venix foi desenhada para
                  resolver o problema de provisionamento seguro em larga escala.
                </p>
                <p>
                  <strong>Decisões Arquiteturais:</strong> Utilizamos{" "}
                  <strong className="text-white">Docker</strong> para garantir
                  isolamento estrito de hardware (CPU/RAM) por instância. O core
                  de dados utiliza uma estratégia dual:{" "}
                  <strong className="text-white">PostgreSQL</strong> gerencia o
                  estado relacional e faturamento, enquanto o{" "}
                  <strong className="text-white">ClickHouse</strong> processa a
                  ingestão massiva de logs de telemetria em tempo real,
                  permitindo análises ultra-rápidas sem onerar o banco
                  principal.
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-zinc-300 font-medium">
                  <Cpu className="w-4 h-4 text-purple-400" /> Stack Tecnológica
                </div>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Next.js",
                    "Node.js",
                    "Docker",
                    "Redis",
                    "PostgreSQL",
                    "ClickHouse",
                    "TypeScript",
                    "Golang",
                    "EBPF",
                    "TailwindCSS",
                    "Linux",
                  ].map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-full text-xs text-zinc-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-2 text-sm text-zinc-300 font-medium">
                  <Lock className="w-4 h-4 text-purple-400" /> Engenharia de
                  Segurança
                </div>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-zinc-500">
                  <li className="flex items-center gap-2">
                    • Isolamento Rootless via Containers
                  </li>
                  <li className="flex items-center gap-2">
                    • Controle rigoroso de ACL/RBAC
                  </li>
                  <li className="flex items-center gap-2">
                    • Anonimização de Logs (LGPD)
                  </li>
                  <li className="flex items-center gap-2">
                    • Mitigação Ativa de DDoS com Cloudflare e EBPF
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex flex-col justify-end gap-4 md:w-48">
              <button
                onClick={() => handleRedirect("venix")}
                className="w-full flex items-center justify-center gap-2 bg-zinc-100 text-black px-4 py-2.5 rounded-lg text-sm font-semibold hover:bg-white transition-colors cursor-pointer"
              >
                <ExternalLink className="w-4 h-4" /> Acessar Cloud
              </button>
            </div>
          </div>
        </motion.div>

        {/* Card: Giggle Bot */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeInUp}
          className="group relative overflow-hidden bg-[#0a0a0a] border border-zinc-800/50 rounded-3xl p-8 md:p-10 transition-colors hover:border-indigo-500/30"
        >
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-600/5 blur-[120px] rounded-full pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row gap-10">
            <div className="flex-1 space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-indigo-500/10 rounded-xl flex items-center justify-center text-indigo-400 border border-indigo-500/20">
                  <Bot className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-2xl font-bold text-white">Giggle Bot</h4>
                  <span className="text-indigo-400 text-sm font-medium">
                    Automação de Vendas & IA Anti-Fraude
                  </span>
                </div>
              </div>

              <div className="text-zinc-400 text-sm leading-relaxed space-y-4">
                <p>
                  Ecossistema autônomo de e-commerce integrado ao Discord,
                  lidando com transações e moderação em tempo real.
                </p>
                <p>
                  <strong>Decisões Arquiteturais:</strong> O backend foi
                  reescrito utilizando{" "}
                  <strong className="text-white">Elysia</strong> para maximizar
                  o throughput de requisições web. A grande inovação do projeto
                  é a camada de segurança preditiva: integramos{" "}
                  <strong className="text-white">TensorFlow.js</strong> para
                  treinar modelos que calculam o <em>Scoring de Reputação</em>{" "}
                  dos usuários. Isso permite identificar anomalias (como
                  spoofing ou carding) e aplicar ações de Anti-Cheat preemptivas
                  antes que a fraude ocorra. O{" "}
                  <strong className="text-white">Redis</strong> atua como cache
                  distribuído para rate-limiting severo.
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-zinc-300 font-medium">
                  <Cpu className="w-4 h-4 text-indigo-400" /> Stack Tecnológica
                </div>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Elysia",
                    "TypeScript",
                    "Drizzle ORM",
                    "MySQL",
                    "TensorFlow.js",
                    "Redis",
                    "Discord API",
                  ].map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-full text-xs text-zinc-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-2 text-sm text-zinc-300 font-medium">
                  <ShieldAlert className="w-4 h-4 text-indigo-400" /> Defesa
                  Ofensiva & ML
                </div>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-zinc-500">
                  <li className="flex items-center gap-2">
                    • Machine Learning Anti-Cheat
                  </li>
                  <li className="flex items-center gap-2">
                    • Sistema de Scoring de Reputação
                  </li>
                  <li className="flex items-center gap-2">
                    • Criptografia End-to-End de Transações
                  </li>
                  <li className="flex items-center gap-2">
                    • Rate Limiting Dinâmico (Redis)
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex flex-col justify-end gap-4 md:w-48">
              <button
                onClick={() => handleRedirect("giggle")}
                className="w-full flex items-center justify-center gap-2 bg-zinc-900 border border-zinc-800 text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-zinc-800 transition-colors cursor-pointer"
              >
                <Github className="w-4 h-4" /> Ver Aplicação
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Componente Principal
export default function PortfolioModern() {
  return (
    <div className="min-h-screen bg-[#050505] text-zinc-300 font-sans overflow-x-hidden selection:bg-purple-500/30">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] opacity-30 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 blur-[120px] rounded-full mix-blend-screen" />
      </div>

      <nav className="relative z-10 flex items-center justify-between max-w-5xl mx-auto py-6 px-6">
        <span className="text-white font-bold tracking-tight flex items-center gap-2">
          <div className="w-6 h-6 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-md" />
          Adriel.dev
        </span>
        <div className="hidden md:flex gap-8 text-sm font-medium text-zinc-400">
          <a href="#" className="hover:text-white transition-colors">
            Início
          </a>
          <a href="#projetos" className="hover:text-white transition-colors">
            Projetos
          </a>
          <a href="#contato" className="hover:text-white transition-colors">
            Contato
          </a>
        </div>
      </nav>

      <main className="relative z-10 max-w-5xl mx-auto px-6 pt-24 pb-32 space-y-40">
        <motion.section
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="flex flex-col items-center text-center space-y-8"
        >
          <motion.div
            variants={fadeInUp}
            className="w-20 h-20 rounded-full border border-zinc-800 bg-zinc-900 overflow-hidden p-1"
          >
            <img
              src="https://github.com/shadcn.png"
              alt="Adriel"
              className="w-full h-full rounded-full object-cover"
            />
          </motion.div>

          <motion.div variants={fadeInUp} className="space-y-2">
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-white">
              Olá, sou{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400">
                Adriel
              </span>{" "}
              ✨
            </h1>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-500">
              Desenvolvedor Full-Stack & Cyber Segurança
            </h2>
          </motion.div>

          <motion.p
            variants={fadeInUp}
            className="max-w-2xl text-zinc-400 leading-relaxed text-sm md:text-base"
          >
            Especialista na construção de arquiteturas web escaláveis com foco
            rigoroso em{" "}
            <strong className="text-white">segurança defensiva</strong>.
            Atualmente lidero o desenvolvimento de dois projetos principais: a
            plataforma <strong className="text-purple-400">Venix Cloud</strong>{" "}
            e o ecossistema{" "}
            <strong className="text-indigo-400">Giggle Bot</strong>.
          </motion.p>

          <motion.div
            variants={fadeInUp}
            className="flex items-center gap-4 pt-4"
          >
            <a
              href="#contato"
              className="flex items-center gap-2 bg-zinc-100 text-black px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-white transition-colors"
            >
              <Mail className="w-4 h-4" /> Entrar em Contato
            </a>
            <a
              href="#projetos"
              className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-zinc-800 transition-colors"
            >
              <Monitor className="w-4 h-4" /> Ver Projetos
            </a>
            <div className="h-6 w-px bg-zinc-800 mx-2" />
            <div className="flex gap-4 text-zinc-400">
              <Github className="w-5 h-5 hover:text-white cursor-pointer transition-colors" />
              <Linkedin className="w-5 h-5 hover:text-white cursor-pointer transition-colors" />
            </div>
          </motion.div>
        </motion.section>

        <section className="space-y-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
          >
            <h3 className="text-3xl font-bold text-white tracking-tight">
              Stack & Especialidades
            </h3>
            <p className="text-zinc-400 mt-2 text-sm">
              Ferramentas e tecnologias que utilizo para construir e proteger
              sistemas.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-6"
          >
            <motion.div
              variants={fadeInUp}
              className="bg-[#0a0a0a] border border-zinc-800/50 p-8 rounded-2xl hover:border-purple-500/30 transition-colors"
            >
              <div className="w-10 h-10 bg-purple-500/10 rounded-lg flex items-center justify-center mb-6 text-purple-400">
                <Monitor className="w-5 h-5" />
              </div>
              <h4 className="text-white font-semibold mb-4">Desenvolvimento</h4>
              <ul className="space-y-3 text-sm text-zinc-400">
                <li>• React.js & Next.js</li>
                <li>• TypeScript & Tailwind CSS</li>
                <li>• Node.js & Elysia</li>
                <li>• Drizzle ORM</li>
              </ul>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="bg-[#0a0a0a] border border-zinc-800/50 p-8 rounded-2xl hover:border-indigo-500/30 transition-colors"
            >
              <div className="w-10 h-10 bg-indigo-500/10 rounded-lg flex items-center justify-center mb-6 text-indigo-400">
                <Database className="w-5 h-5" />
              </div>
              <h4 className="text-white font-semibold mb-4">Dados & Infra</h4>
              <ul className="space-y-3 text-sm text-zinc-400">
                <li>• PostgreSQL & MySQL</li>
                <li>• ClickHouse (Logs Analytics)</li>
                <li>• Docker & Containerização</li>
                <li>• Git & CI/CD pipeline</li>
              </ul>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="bg-[#0a0a0a] border border-zinc-800/50 p-8 rounded-2xl hover:border-blue-500/30 transition-colors"
            >
              <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center mb-6 text-blue-400">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="text-white font-semibold mb-4">Cyber Segurança</h4>
              <ul className="space-y-3 text-sm text-zinc-400">
                <li>• Prevenção de Fraudes (ML)</li>
                <li>• Testes de Intrusão (Pentest)</li>
                <li>• Criptografia & Auth Segura</li>
                <li>• Conformidade LGPD</li>
              </ul>
            </motion.div>
          </motion.div>
        </section>

        {/* Integração do Componente de Projetos */}
        <ProjectsSection />

        <motion.section
          id="contato"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="relative overflow-hidden bg-[#0a0a0a] border border-zinc-800/50 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row gap-12 items-center"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-purple-900/20 via-transparent to-transparent pointer-events-none" />

          <div className="flex-1 space-y-4 relative z-10">
            <h3 className="text-4xl md:text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-white to-purple-200">
              Tirando ideias do papel.
              <br />
              Vamos construir algo seguro.
            </h3>
            <p className="text-zinc-400 text-sm">
              Tem um projeto em mente ou precisa de consultoria em segurança?
              Vamos conversar!
            </p>
          </div>

          <form className="flex-1 w-full space-y-4 bg-[#050505] p-6 rounded-2xl border border-zinc-800/50 relative z-10">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-zinc-400">Nome</label>
              <input
                type="text"
                placeholder="Seu Nome"
                className="w-full bg-[#0a0a0a] border border-zinc-800 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-purple-500 transition-colors"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-zinc-400">
                E-mail
              </label>
              <input
                type="email"
                placeholder="contato@exemplo.com"
                className="w-full bg-[#0a0a0a] border border-zinc-800 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-purple-500 transition-colors"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-zinc-400">
                Mensagem
              </label>
              <textarea
                rows={4}
                placeholder="Como posso te ajudar?"
                className="w-full bg-[#0a0a0a] border border-zinc-800 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-purple-500 transition-colors resize-none"
              />
            </div>

            <div className="flex items-start gap-2 py-2">
              <input
                type="checkbox"
                id="lgpd"
                className="mt-1 rounded border-zinc-800 bg-[#0a0a0a] text-purple-500 focus:ring-purple-500 focus:ring-offset-0"
              />
              <label
                htmlFor="lgpd"
                className="text-xs text-zinc-500 leading-tight"
              >
                Declaro ciência e concordo que meus dados sejam processados de
                acordo com as políticas da LGPD para fins de contato.
              </label>
            </div>

            <button
              type="button"
              className="w-full flex justify-center items-center gap-2 bg-zinc-100 text-black px-4 py-2.5 rounded-lg text-sm font-semibold hover:bg-white transition-colors"
            >
              Enviar <Send className="w-4 h-4" />
            </button>
          </form>
        </motion.section>
      </main>

      <footer className="border-t border-zinc-800/50 py-8 px-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-zinc-500">
          <div className="flex flex-col gap-1 text-center md:text-left">
            <span className="font-semibold text-zinc-300">Adriel Vieira</span>
            <span>Brasil</span>
            <span>
              © {new Date().getFullYear()} Adriel. Todos os direitos reservados.
            </span>
          </div>
          <div className="text-center md:text-right flex flex-col gap-2">
            <span>Desenvolvido com Next.js, TypeScript e Tailwind CSS v4.</span>
            <div className="flex justify-center md:justify-end gap-4 mt-2 md:mt-0">
              <Github className="w-4 h-4 hover:text-white transition-colors cursor-pointer" />
              <Linkedin className="w-4 h-4 hover:text-white transition-colors cursor-pointer" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
