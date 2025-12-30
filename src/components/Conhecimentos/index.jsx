import { CardConhecimento } from "./CardConhecimento";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

import Html from "../../assets/tec/html.svg";
import Css from "../../assets/tec/css.svg";
import React from "../../assets/tec/react.svg";
import Javascript from "../../assets/tec/javascript.svg";
import Next from "../../assets/tec/next.svg";
import Sass from "../../assets/tec/sass.svg";
import Tailwindcss from "../../assets/tec/tailwindcss.svg";
import Typescript from "../../assets/tec/typescript.svg";
import StyledComponents from "../../assets/tec/styled-components.svg";

import capslock from "../../assets/softskills/capslock-fill.svg";
import chat from "../../assets/softskills/chat-left-quote.svg";
import check from "../../assets/softskills/check-square.svg";
import cup from "../../assets/softskills/cup-hot.svg";
import pcdisplay from "../../assets/softskills/pc-display.svg";
import peoplefill from "../../assets/softskills/people-fill.svg";
import peoplelines from "../../assets/softskills/person-lines-fill.svg";
import person from "../../assets/softskills/person-video3.svg";

import { Botao } from "../Projetos/Botao";

export function Conhecimentos() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.4 },
    },
  };

  return (
    <section
      id="Conhecimentos"
      className="py-12 lg:py-20 px-4 lg:px-8 bg-gradient-to-b from-black via-purple-950/10 to-black flex flex-col items-center justify-around space-y-8 lg:space-y-10 relative overflow-hidden"
    >
      {/* Elementos decorativos */}
      <div className="absolute left-0 top-1/2 w-96 h-96 bg-violet-700 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse"></div>
      <div className="absolute right-0 bottom-0 w-96 h-96 bg-purple-700 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse delay-1000"></div>

      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-8"
      >
        <h2 className="text-white font-bold text-5xl pb-4">
          <span className="gradient-text">Stack</span> Tecnológico
        </h2>
        <div className="h-1 w-24 bg-gradient-to-r from-violet-600 to-purple-600 mx-auto rounded"></div>
      </motion.div>

      <div className="flex flex-col lg:flex-row items-stretch justify-center gap-8 max-w-7xl w-full relative z-10">
        {/* Frontend */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="flex-1 w-full"
        >
          <div className="glass-effect rounded-2xl p-6 lg:p-8 hover:glow-effect transition-all duration-300 h-full">
            <h3 className="text-white font-bold text-2xl lg:text-3xl pb-6 gradient-text text-center">
              Frontend
            </h3>
            <div className="space-y-4 text-left">
              <div>
                <h4 className="text-violet-400 font-semibold mb-3">Core</h4>
                <div className="flex flex-wrap gap-2">
                  <span className="glass-effect px-3 py-2 rounded-lg border border-violet-500/30 text-sm">
                    React 18/19
                  </span>
                  <span className="glass-effect px-3 py-2 rounded-lg border border-violet-500/30 text-sm">
                    TypeScript
                  </span>
                  <span className="glass-effect px-3 py-2 rounded-lg border border-violet-500/30 text-sm">
                    Next.js
                  </span>
                  <span className="glass-effect px-3 py-2 rounded-lg border border-violet-500/30 text-sm">
                    JavaScript
                  </span>
                </div>
              </div>

              <div>
                <h4 className="text-violet-400 font-semibold mb-3">Styling</h4>
                <div className="flex flex-wrap gap-2">
                  <span className="glass-effect px-3 py-2 rounded-lg border border-violet-500/30 text-sm">
                    Tailwind CSS
                  </span>
                  <span className="glass-effect px-3 py-2 rounded-lg border border-violet-500/30 text-sm">
                    Sass / SCSS
                  </span>
                  <span className="glass-effect px-3 py-2 rounded-lg border border-violet-500/30 text-sm">
                    HTML5
                  </span>
                  <span className="glass-effect px-3 py-2 rounded-lg border border-violet-500/30 text-sm">
                    CSS3
                  </span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-violet-400 font-semibold mb-3">
                Bibliotecas UX
              </h4>
              <div className="flex flex-wrap gap-2">
                <span className="glass-effect px-3 py-2 rounded-lg border border-violet-500/30 text-sm">
                  React Router
                </span>
                <span className="glass-effect px-3 py-2 rounded-lg border border-violet-500/30 text-sm">
                  TanStack Query
                </span>
                <span className="glass-effect px-3 py-2 rounded-lg border border-violet-500/30 text-sm">
                  Framer Motion
                </span>
                <span className="glass-effect px-3 py-2 rounded-lg border border-violet-500/30 text-sm">
                  React Hook Form
                </span>
                <span className="glass-effect px-3 py-2 rounded-lg border border-violet-500/30 text-sm">
                  Axios
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Backend & Cloud */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="flex-1 w-full"
        >
          <div className="glass-effect rounded-2xl p-6 lg:p-8 hover:glow-effect transition-all duration-300 h-full">
            <h3 className="text-white font-bold text-2xl lg:text-3xl pb-6 gradient-text text-center">
              Backend & Cloud
            </h3>
            <div className="space-y-4 text-left">
              <div>
                <h4 className="text-violet-400 font-semibold mb-3">Backend</h4>
                <div className="flex flex-wrap gap-2">
                  <span className="glass-effect px-3 py-2 rounded-lg border border-violet-500/30 text-sm">
                    Node.js
                  </span>
                  <span className="glass-effect px-3 py-2 rounded-lg border border-violet-500/30 text-sm">
                    Fastify
                  </span>
                  <span className="glass-effect px-3 py-2 rounded-lg border border-violet-500/30 text-sm">
                    AdonisJS
                  </span>
                  <span className="glass-effect px-3 py-2 rounded-lg border border-violet-500/30 text-sm">
                    Prisma ORM
                  </span>
                  <span className="glass-effect px-3 py-2 rounded-lg border border-violet-500/30 text-sm">
                    REST APIs
                  </span>
                </div>
              </div>

              <div>
                <h4 className="text-violet-400 font-semibold mb-3">
                  Cloud & DevOps
                </h4>
                <div className="flex flex-wrap gap-2">
                  <span className="glass-effect px-3 py-2 rounded-lg border border-violet-500/30 text-sm">
                    Azure DevOps
                  </span>
                  <span className="glass-effect px-3 py-2 rounded-lg border border-violet-500/30 text-sm">
                    CI/CD
                  </span>
                  <span className="glass-effect px-3 py-2 rounded-lg border border-violet-500/30 text-sm">
                    Docker
                  </span>
                  <span className="glass-effect px-3 py-2 rounded-lg border border-violet-500/30 text-sm">
                    Railway
                  </span>
                </div>
              </div>

              <div>
                <h4 className="text-violet-400 font-semibold mb-3">
                  Banco de Dados
                </h4>
                <div className="flex flex-wrap gap-2">
                  <span className="glass-effect px-3 py-2 rounded-lg border border-violet-500/30 text-sm">
                    PostgreSQL
                  </span>
                  <span className="glass-effect px-3 py-2 rounded-lg border border-violet-500/30 text-sm">
                    WebSocket
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Soft Skills */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="flex-1 w-full"
        >
          <div className="glass-effect rounded-2xl p-6 lg:p-8 hover:glow-effect transition-all duration-300 h-full">
            <h3 className="text-white font-bold text-2xl lg:text-3xl pb-6 gradient-text text-center">
              Soft Skills
            </h3>
            <div className="space-y-4 text-left">
              <div>
                <h4 className="text-violet-400 font-semibold mb-3">
                  Habilidades
                </h4>
                <div className="flex flex-wrap gap-2">
                  <span className="glass-effect px-3 py-2 rounded-lg border border-violet-500/30 text-sm">
                    Organização
                  </span>
                  <span className="glass-effect px-3 py-2 rounded-lg border border-violet-500/30 text-sm">
                    Trabalho em equipe
                  </span>
                  <span className="glass-effect px-3 py-2 rounded-lg border border-violet-500/30 text-sm">
                    Liderança
                  </span>
                  <span className="glass-effect px-3 py-2 rounded-lg border border-violet-500/30 text-sm">
                    Pensamento Crítico
                  </span>
                  <span className="glass-effect px-3 py-2 rounded-lg border border-violet-500/30 text-sm">
                    Proatividade
                  </span>
                  <span className="glass-effect px-3 py-2 rounded-lg border border-violet-500/30 text-sm">
                    Comunicação
                  </span>
                  <span className="glass-effect px-3 py-2 rounded-lg border border-violet-500/30 text-sm">
                    Flexibilidade
                  </span>
                  <span className="glass-effect px-3 py-2 rounded-lg border border-violet-500/30 text-sm">
                    Melhoria contínua
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
