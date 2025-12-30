import Perfil from "../../assets/perfil.png";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

export function CardSobreMim() {
  const email = "gh.dourado77@gmail.com";
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section
      id="CardSobreMim"
      className="bg-gradient-to-b from-black via-purple-950/10 to-black text-white pt-20 pb-20 relative overflow-hidden"
    >
      {/* Elementos decorativos */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-700 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse"></div>

      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        className="max-w-6xl mx-auto px-4 relative z-10"
      >
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div variants={itemVariants}>
            <div className="flex items-center gap-4 mb-6">
              <div className="h-1 w-12 bg-gradient-to-r from-violet-600 to-purple-600 rounded"></div>
              <h2 className="text-4xl font-bold gradient-text">
                Sobre Guilherme Henrique
              </h2>
            </div>

            <motion.p
              variants={itemVariants}
              className="text-xl py-4 text-violet-400 font-semibold"
            >
              Desenvolvedor Frontend / Full Stack
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="space-y-4 text-gray-300 leading-relaxed"
            >
              <p>
                Atualmente atuo{" "}
                <span className="text-violet-400 font-semibold">
                  com foco principal na Monumenta
                </span>
                , desenvolvendo aplicações web modernas para grandes empresas
                como{" "}
                <span className="text-violet-400 font-semibold">
                  Banco do Brasil, Petrobras, CCBB, SEBRAE
                </span>
                , além de eventos nacionais e internacionais de grande
                visibilidade.
              </p>
              <p>
                Paralelamente, realizo a{" "}
                <span className="text-violet-400 font-semibold">
                  manutenção e evolução contínua
                </span>{" "}
                de uma plataforma SaaS corporativa desenvolvida anteriormente na{" "}
                <span className="text-violet-400 font-semibold">
                  Go On Ad Desk
                </span>
                , garantindo estabilidade, performance e aderência às regras de
                negócio.
              </p>
              <p>
                Tenho forte preocupação com{" "}
                <span className="text-violet-400 font-semibold">
                  qualidade de código, UX, performance e escalabilidade
                </span>
                , atuando de forma completa como desenvolvedor frontend ou full
                stack, conforme a necessidade do projeto.
              </p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="mt-8 grid grid-cols-2 gap-4"
            >
              <div className="glass-effect p-4 rounded-lg hover:glow-effect transition-all duration-300">
                <h3 className="text-3xl font-bold gradient-text">40+</h3>
                <p className="text-sm text-gray-400">Aplicações em 2025</p>
              </div>
              <div className="glass-effect p-4 rounded-lg hover:glow-effect transition-all duration-300">
                <h3 className="text-3xl font-bold gradient-text">4+ anos</h3>
                <p className="text-sm text-gray-400">De experiência</p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex justify-center items-center"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-purple-600 rounded-full blur-2xl opacity-50"></div>
              <img
                src={Perfil}
                alt="Guilherme Henrique"
                className="w-72 h-72 rounded-full relative z-10 border-4 border-violet-500/50 shadow-2xl"
              />
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          variants={containerVariants}
          className="py-12 flex gap-8 flex-wrap justify-center"
        >
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap justify-center gap-4"
          >
            <motion.a
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              target="_blank"
              href="/GUILHERME H - FULLSTACK WEB.pdf"
              className="glass-effect border-2 border-violet-600 hover:bg-violet-600 text-white duration-300 px-12 py-3 font-medium flex items-center uppercase rounded-lg"
            >
              📄 CV
            </motion.a>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex flex-wrap justify-center gap-4 text-sm"
          >
            <motion.a
              whileHover={{ scale: 1.05, y: -5 }}
              target="_blank"
              href="https://wa.me/5538998542256"
              className="flex flex-col gap-1 rounded-lg items-center glass-effect p-4 border-2 border-transparent hover:border-violet-600 duration-300"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="#8b5cf6"
                className="bi bi-whatsapp"
                viewBox="0 0 16 16"
              >
                <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z" />
              </svg>
              <p>(38) 99854-2256</p>
            </motion.a>
            <motion.button
              whileHover={{ scale: 1.05, y: -5 }}
              onClick={handleCopyEmail}
              className="flex flex-col gap-1 rounded-lg items-center glass-effect p-4 border-2 border-transparent hover:border-violet-600 duration-300"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="#8b5cf6"
                className="bi bi-envelope-at-fill"
                viewBox="0 0 16 16"
              >
                <path d="M2 2A2 2 0 0 0 .05 3.555L8 8.414l7.95-4.859A2 2 0 0 0 14 2H2Zm-2 9.8V4.698l5.803 3.546L0 11.801Zm6.761-2.97-6.57 4.026A2 2 0 0 0 2 14h6.256A4.493 4.493 0 0 1 8 12.5a4.49 4.49 0 0 1 1.606-3.446l-.367-.225L8 9.586l-1.239-.757ZM16 9.671V4.697l-5.803 3.546.338.208A4.482 4.482 0 0 1 12.5 8c1.414 0 2.675.652 3.5 1.671Z" />
                <path d="M15.834 12.244c0 1.168-.577 2.025-1.587 2.025-.503 0-1.002-.228-1.12-.648h-.043c-.118.416-.543.643-1.015.643-.77 0-1.259-.542-1.259-1.434v-.529c0-.844.481-1.4 1.26-1.4.585 0 .87.333.953.63h.03v-.568h.905v2.19c0 .272.18.42.411.42.315 0 .639-.415.639-1.39v-.118c0-1.277-.95-2.326-2.484-2.326h-.04c-1.582 0-2.64 1.067-2.64 2.724v.157c0 1.867 1.237 2.654 2.57 2.654h.045c.507 0 .935-.07 1.18-.18v.731c-.219.1-.643.175-1.237.175h-.044C10.438 16 9 14.82 9 12.646v-.214C9 10.36 10.421 9 12.485 9h.035c2.12 0 3.314 1.43 3.314 3.034v.21Zm-4.04.21v.227c0 .586.227.8.581.8.31 0 .564-.17.564-.743v-.367c0-.516-.275-.708-.572-.708-.346 0-.573.245-.573.791Z" />
              </svg>
              <p>gh.dourado77@gmail.com</p>
            </motion.button>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
