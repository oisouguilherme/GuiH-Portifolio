import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useState } from "react";

export function Experiencia() {
  const [selectedExp, setSelectedExp] = useState(0);
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const experiences = [
    {
      title: "Desenvolvedor Frontend / Full Stack",
      company: "Monumenta",
      period: "2025 · Atual",
      description:
        "Atuação no desenvolvimento de aplicações web modernas e interativas para grandes empresas, instituições financeiras e eventos de grande escala, com foco em performance, UX e escalabilidade.",
      highlights: [
        "40+ aplicações desenvolvidas em 2025",
        "Sistemas de agendamento, filas virtuais, jogos interativos, totens e PWAs",
        "Integração frontend com APIs REST",
        "CI/CD e deploy em Azure",
        "Projetos para Banco do Brasil, Petrobras, CCBB, SEBRAE, Web Summit, CCXP",
      ],
      color: "violet",
    },
    {
      title: "Desenvolvedor Full Stack",
      company: "Go On Ad Desk",
      period: "Jan 2022 · Atual",
      description:
        "Atuação contínua na manutenção, sustentação e evolução de uma plataforma SaaS empresarial de grande porte voltada à gestão de publicidade e marketing digital.",
      highlights: [
        "API REST escalável com Node.js, AdonisJS e TypeScript",
        "Regras de negócio complexas (campanhas, financeiro, analytics)",
        "Comunicação em tempo real com WebSocket",
        "Modelagem e otimização de banco de dados PostgreSQL",
        "Dashboards analíticos e colaboração em tempo real",
        "Integrações com Google Cloud e serviços externos",
      ],
      color: "purple",
    },
  ];

  return (
    <section
      id="Experiencia"
      className="bg-black py-20 px-8 lg:px-24 relative overflow-hidden"
    >
      {/* Elementos decorativos */}
      <div className="absolute right-0 top-1/4 w-96 h-96 bg-violet-700 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse"></div>

      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h2 className="text-white text-5xl font-bold">
          <span className="gradient-text">Experiências</span> Profissionais
        </h2>
        <div className="h-1 w-24 bg-gradient-to-r from-violet-600 to-purple-600 mx-auto rounded mt-4"></div>
      </motion.div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Seleção de empresas */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:w-1/3"
          >
            <div className="glass-effect rounded-2xl p-4 space-y-2">
              {experiences.map((exp, index) => (
                <motion.button
                  key={index}
                  onClick={() => setSelectedExp(index)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full text-left p-4 rounded-xl transition-all duration-300 ${
                    selectedExp === index
                      ? "bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-lg"
                      : "text-gray-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <p className="font-bold text-lg">{exp.company}</p>
                  <p className="text-sm opacity-90">{exp.period}</p>
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Conteúdo da experiência selecionada */}
          <motion.div
            key={selectedExp}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:w-2/3"
          >
            <div className="glass-effect rounded-2xl p-8 hover:glow-effect transition-all duration-300">
              <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6 gap-4">
                <div>
                  <h3 className="text-2xl font-bold text-white">
                    {experiences[selectedExp].title}
                  </h3>
                  <p className="text-xl gradient-text font-semibold mt-2">
                    {experiences[selectedExp].company}
                  </p>
                </div>
                <span className="glass-effect px-4 py-2 rounded-full text-sm font-medium border border-violet-500/30">
                  {experiences[selectedExp].period}
                </span>
              </div>

              <p className="text-gray-300 leading-relaxed mb-6">
                {experiences[selectedExp].description}
              </p>

              <div className="space-y-3">
                <h4 className="text-violet-400 font-semibold mb-3">
                  Destaques:
                </h4>
                {experiences[selectedExp].highlights.map((highlight, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="flex items-start gap-3 group"
                  >
                    <div className="mt-1 h-2 w-2 rounded-full bg-gradient-to-r from-violet-600 to-purple-600 group-hover:scale-150 transition-transform"></div>
                    <p className="text-gray-300 group-hover:text-white transition-colors">
                      {highlight}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
