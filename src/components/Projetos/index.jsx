import { CardProjeto } from "./CardProjeto";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Page1 from "../../assets/projetos/page1.png";
import Page2 from "../../assets/projetos/page2.png";
import Page3 from "../../assets/projetos/page3.png";
import Page4 from "../../assets/projetos/page4.png";
import Page5 from "../../assets/projetos/page5.png";
import Page6 from "../../assets/projetos/page6.png";
import Page7 from "../../assets/projetos/page7.png";
import Page8 from "../../assets/projetos/page8.png";
import Page9 from "../../assets/projetos/page9.png";
import Page10 from "../../assets/projetos/page10.png";

import { Botao } from "./Botao";
import { useState } from "react";

export function Projetos() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [activeCategory, setActiveCategory] = useState("todos");

  const categories = [
    { id: "todos", name: "Todos" },
    { id: "eventos", name: "Eventos & Grandes Plataformas" },
    { id: "financeiro", name: "Instituições Financeiras" },
    { id: "gamificacao", name: "Gamificação & Interatividade" },
  ];

  const projetos = [
    // Eventos & Grandes Plataformas
    {
      title: "Web Summit Portugal 2025",
      client: "Petrobras",
      image: Page1,
      tec1: "React",
      tec2: "Azure",
      link: "#",
      category: "eventos",
    },
    {
      title: "CCXP",
      client: "Agendamento e Fila Virtual",
      image: Page2,
      tec1: "React",
      tec2: "TypeScript",
      link: "#",
      category: "eventos",
    },
    {
      title: "COP30",
      client: "Sistema de Agendamento",
      image: Page3,
      tec1: "Next.js",
      tec2: "Tailwind",
      link: "#",
      category: "eventos",
    },
    {
      title: "Rio2C",
      client: "Fila Virtual",
      image: Page4,
      tec1: "React",
      tec2: "WebSocket",
      link: "#",
      category: "eventos",
    },

    // Instituições Financeiras
    {
      title: "Portal BB DLS15",
      client: "Banco do Brasil",
      image: Page5,
      tec1: "React",
      tec2: "Azure",
      link: "#",
      category: "financeiro",
    },
    {
      title: "Validador de Tagueamento BB",
      client: "Banco do Brasil",
      image: Page6,
      tec1: "Next.js",
      tec2: "TypeScript",
      link: "#",
      category: "financeiro",
    },
    {
      title: "Osiris BB em Todo Canto",
      client: "Banco do Brasil",
      image: Page7,
      tec1: "React",
      tec2: "PWA",
      link: "#",
      category: "financeiro",
    },
    {
      title: "Ourocap BB Seguros",
      client: "Banco do Brasil",
      image: Page8,
      tec1: "Next.js",
      tec2: "Tailwind",
      link: "#",
      category: "financeiro",
    },

    // Gamificação & Interatividade
    {
      title: "Genius Cultura",
      client: "Múltiplas variações",
      image: Page9,
      tec1: "React",
      tec2: "Gamificação",
      link: "#",
      category: "gamificacao",
    },
    {
      title: "Fato ou Fake",
      client: "Várias edições",
      image: Page10,
      tec1: "React",
      tec2: "Interactive",
      link: "#",
      category: "gamificacao",
    },
    {
      title: "Rap In Cena",
      client: "Votação e Exibição",
      image: Page1,
      tec1: "React",
      tec2: "Real-time",
      link: "#",
      category: "gamificacao",
    },
  ];

  const filteredProjects =
    activeCategory === "todos"
      ? projetos
      : projetos.filter((p) => p.category === activeCategory);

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
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.4 },
    },
  };

  return (
    <section
      id="Projetos"
      className="bg-gradient-to-b from-black via-purple-950/10 to-black flex flex-col items-center px-4 py-20 space-y-16 relative overflow-hidden"
    >
      {/* Elementos decorativos */}
      <div className="absolute left-0 bottom-0 w-96 h-96 bg-purple-700 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse"></div>

      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <h2 className="text-white font-bold text-5xl mb-4">
          Meus <span className="gradient-text">Projetos</span>
        </h2>
        <div className="h-1 w-24 bg-gradient-to-r from-violet-600 to-purple-600 mx-auto rounded"></div>
        <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
          Projetos desenvolvidos para grandes empresas, eventos internacionais e
          instituições financeiras
        </p>
      </motion.div>

      {/* Filtros de categoria */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="flex flex-wrap gap-4 justify-center"
      >
        {categories.map((category) => (
          <motion.button
            key={category.id}
            onClick={() => setActiveCategory(category.id)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
              activeCategory === category.id
                ? "bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-lg"
                : "glass-effect text-gray-400 hover:text-white border border-violet-500/30"
            }`}
          >
            {category.name}
          </motion.button>
        ))}
      </motion.div>

      {/* Grid de projetos */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-8 justify-center relative z-10"
      >
        {filteredProjects.map((projeto, index) => (
          <motion.div
            key={`${projeto.title}-${index}`}
            variants={itemVariants}
            layout
          >
            <CardProjeto
              title={projeto.title}
              client={projeto.client}
              image={projeto.image}
              tec1={projeto.tec1}
              tec2={projeto.tec2}
              link={projeto.link}
            />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
