import { useState } from "react";

interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  media?: {
    type: "image" | "video";
    url: string;
    thumbnail?: string;
  };
}

function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Área onde você pode adicionar seus projetos com imagens/vídeos
  const projects: Project[] = [
    {
      id: 1,
      title: "Web Summit Portugal 2025",
      category: "Eventos & Grandes Plataformas",
      description:
        "Aplicação desenvolvida para a Petrobras no Web Summit Portugal",
      // Adicione aqui: media: { type: 'image', url: '/path/to/image.jpg' }
    },
    {
      id: 2,
      title: "Portal BB DLS15",
      category: "Instituições Financeiras",
      description: "Portal desenvolvido para o Banco do Brasil",
      // Adicione aqui: media: { type: 'video', url: '/path/to/video.mp4', thumbnail: '/path/to/thumb.jpg' }
    },
    {
      id: 3,
      title: "Genius Cultura",
      category: "Gamificação & Interatividade",
      description: "Jogo interativo desenvolvido com múltiplas variações",
    },
    {
      id: 4,
      title: "CCXP – Agendamento e Fila Virtual",
      category: "Eventos & Grandes Plataformas",
      description: "Sistema de agendamento e fila virtual para CCXP",
    },
    {
      id: 5,
      title: "Validador de Tagueamento BB",
      category: "Instituições Financeiras",
      description: "Ferramenta de validação para Banco do Brasil",
    },
    {
      id: 6,
      title: "COP30 – Sistema de Agendamento",
      category: "Eventos & Grandes Plataformas",
      description: "Sistema de agendamento para a COP30",
    },
  ];

  const stack = {
    frontend: [
      "React 18 / 19",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Angular 18",
      "Sass / SCSS",
    ],
    ux: [
      "React Router",
      "TanStack Query",
      "Axios / SWR",
      "React Hook Form",
      "Framer Motion",
      "PWAs",
    ],
    backend: [
      "Node.js",
      "Fastify",
      "AdonisJS",
      "Prisma ORM",
      "APIs REST",
      "Azure Functions",
    ],
    cloud: [
      "Azure DevOps",
      "Azure Static Web Apps",
      "Docker",
      "Railway",
      "Nixpacks",
    ],
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header / Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur-sm border-b border-slate-700">
        <nav className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-white">GH</h1>
            <div className="hidden md:flex gap-8">
              <a
                href="#about"
                className="text-slate-300 hover:text-white transition"
              >
                Sobre
              </a>
              <a
                href="#stack"
                className="text-slate-300 hover:text-white transition"
              >
                Stack
              </a>
              <a
                href="#projects"
                className="text-slate-300 hover:text-white transition"
              >
                Projetos
              </a>
              <a
                href="#contact"
                className="text-slate-300 hover:text-white transition"
              >
                Contato
              </a>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Guilherme Henrique
            </h1>
            <h2 className="text-2xl md:text-3xl text-blue-400 mb-8">
              Desenvolvedor Frontend / Full Stack
            </h2>
            <p className="text-xl text-slate-300 mb-4">
              React • TypeScript • Node.js • Azure
            </p>
            <p className="text-lg text-slate-400 max-w-3xl mx-auto leading-relaxed">
              Desenvolvedor Full Stack com foco em{" "}
              <span className="text-white font-semibold">
                React e TypeScript
              </span>
              , especializado em aplicações web modernas, interativas e de alta
              performance. Experiência em projetos de grande escala para
              instituições financeiras, empresas nacionais e eventos
              internacionais.
            </p>
            <div className="mt-8 flex gap-4 justify-center">
              <a
                href="#projects"
                className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition"
              >
                Ver Projetos
              </a>
              <a
                href="#contact"
                className="px-8 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-semibold transition"
              >
                Contato
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-slate-800/50">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold text-white mb-8 text-center">
            Sobre mim
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-slate-900/50 p-8 rounded-xl border border-slate-700">
              <h3 className="text-2xl font-bold text-blue-400 mb-4">
                Monumenta
              </h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                Atuação no desenvolvimento de aplicações web modernas e
                interativas para grandes empresas, instituições financeiras e
                eventos de grande escala, com foco em performance, UX e
                escalabilidade.
              </p>
              <ul className="text-slate-400 space-y-2">
                <li>✓ 40+ aplicações desenvolvidas em 2025</li>
                <li>✓ Sistemas de agendamento e filas virtuais</li>
                <li>✓ Jogos interativos, totens e PWAs</li>
                <li>✓ Projetos para BB, Petrobras, CCBB, SEBRAE</li>
              </ul>
            </div>
            <div className="bg-slate-900/50 p-8 rounded-xl border border-slate-700">
              <h3 className="text-2xl font-bold text-blue-400 mb-4">
                Go On Ad Desk
              </h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                Manutenção, sustentação e evolução de uma plataforma SaaS
                empresarial de grande porte voltada à gestão de publicidade e
                marketing digital.
              </p>
              <ul className="text-slate-400 space-y-2">
                <li>✓ API REST escalável com Node.js e TypeScript</li>
                <li>✓ Regras de negócio complexas</li>
                <li>✓ WebSocket para tempo real</li>
                <li>✓ PostgreSQL e dashboards analíticos</li>
              </ul>
            </div>
          </div>

          <div className="mt-12 text-center">
            <h3 className="text-2xl font-bold text-white mb-6">Diferenciais</h3>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="bg-slate-900/50 p-6 rounded-xl border border-slate-700">
                <div className="text-4xl mb-3">🚀</div>
                <h4 className="text-white font-semibold mb-2">
                  Alta Produtividade
                </h4>
                <p className="text-slate-400 text-sm">
                  Foco em qualidade e entregas rápidas
                </p>
              </div>
              <div className="bg-slate-900/50 p-6 rounded-xl border border-slate-700">
                <div className="text-4xl mb-3">💪</div>
                <h4 className="text-white font-semibold mb-2">
                  React & TypeScript
                </h4>
                <p className="text-slate-400 text-sm">
                  Domínio completo das tecnologias
                </p>
              </div>
              <div className="bg-slate-900/50 p-6 rounded-xl border border-slate-700">
                <div className="text-4xl mb-3">⚡</div>
                <h4 className="text-white font-semibold mb-2">Full Stack</h4>
                <p className="text-slate-400 text-sm">
                  Frontend, backend e cloud
                </p>
              </div>
              <div className="bg-slate-900/50 p-6 rounded-xl border border-slate-700">
                <div className="text-4xl mb-3">🎯</div>
                <h4 className="text-white font-semibold mb-2">Alto Tráfego</h4>
                <p className="text-slate-400 text-sm">
                  Projetos de grande visibilidade
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stack Section */}
      <section id="stack" className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">
            Stack Tecnológico
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
              <h3 className="text-xl font-bold text-blue-400 mb-4">Frontend</h3>
              <ul className="space-y-2">
                {stack.frontend.map((tech, index) => (
                  <li key={index} className="text-slate-300">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
              <h3 className="text-xl font-bold text-blue-400 mb-4">
                UX & Bibliotecas
              </h3>
              <ul className="space-y-2">
                {stack.ux.map((tech, index) => (
                  <li key={index} className="text-slate-300">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
              <h3 className="text-xl font-bold text-blue-400 mb-4">Backend</h3>
              <ul className="space-y-2">
                {stack.backend.map((tech, index) => (
                  <li key={index} className="text-slate-300">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
              <h3 className="text-xl font-bold text-blue-400 mb-4">
                Cloud & DevOps
              </h3>
              <ul className="space-y-2">
                {stack.cloud.map((tech, index) => (
                  <li key={index} className="text-slate-300">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6 bg-slate-800/50">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold text-white mb-4 text-center">
            Projetos de Destaque
          </h2>
          <p className="text-slate-400 text-center mb-12">
            Clique em um projeto para ver mais detalhes
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <div
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="bg-slate-900/50 rounded-xl border border-slate-700 overflow-hidden cursor-pointer hover:border-blue-500 transition group"
              >
                {project.media ? (
                  <div className="aspect-video bg-slate-800 overflow-hidden">
                    {project.media.type === "image" ? (
                      <img
                        src={project.media.url}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                      />
                    ) : (
                      <div className="relative w-full h-full">
                        {project.media.thumbnail ? (
                          <img
                            src={project.media.thumbnail}
                            alt={project.title}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full bg-slate-800 flex items-center justify-center">
                            <div className="text-slate-600 text-6xl">▶</div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="aspect-video bg-linear-to-br from-blue-900/20 to-purple-900/20 flex items-center justify-center">
                    <div className="text-slate-600 text-6xl">📱</div>
                  </div>
                )}
                <div className="p-6">
                  <div className="text-blue-400 text-sm mb-2">
                    {project.category}
                  </div>
                  <h3 className="text-white font-bold text-lg mb-2">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 text-sm">
                    {project.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-slate-900 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-slate-700"
            onClick={(e) => e.stopPropagation()}
          >
            {selectedProject.media && (
              <div className="aspect-video bg-slate-800">
                {selectedProject.media.type === "image" ? (
                  <img
                    src={selectedProject.media.url}
                    alt={selectedProject.title}
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <video
                    src={selectedProject.media.url}
                    controls
                    className="w-full h-full"
                  />
                )}
              </div>
            )}
            <div className="p-8">
              <div className="text-blue-400 mb-2">
                {selectedProject.category}
              </div>
              <h3 className="text-3xl font-bold text-white mb-4">
                {selectedProject.title}
              </h3>
              <p className="text-slate-300 text-lg leading-relaxed">
                {selectedProject.description}
              </p>
              <button
                onClick={() => setSelectedProject(null)}
                className="mt-6 px-6 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Vamos conversar?
          </h2>
          <p className="text-xl text-slate-300 mb-8">
            Se quiser conversar sobre oportunidades Frontend ou Full Stack,
            fique à vontade para entrar em contato
          </p>
          <div className="flex gap-6 justify-center flex-wrap">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-semibold transition"
            >
              GitHub
            </a>
            <a
              href="mailto:seu@email.com"
              className="px-8 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-semibold transition"
            >
              E-mail
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-slate-700">
        <div className="container mx-auto text-center text-slate-400">
          <p>© 2025 Guilherme Henrique. Todos os direitos reservados.</p>
          <p className="mt-2 text-sm">
            Este portfólio representa experiências reais em produção, com foco
            em soluções escaláveis e performáticas.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
