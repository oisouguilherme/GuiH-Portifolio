import { Link } from "react-scroll";
import { RedeSocial } from "./RedeSocial";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

export function Banner() {
  return (
    <section
      id="Banner"
      className="bg-[url('/bg1.webp')] bg-cover relative overflow-hidden pt-20"
    >
      {/* Gradient overlay animado */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/50 to-black"></div>

      {/* Elementos decorativos flutuantes */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-700 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-violet-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-700"></div>

      <div className="relative h-auto flex flex-col items-center justify-center space-y-14 py-20 px-4">
        <motion.p
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="glass-effect text-white font-medium px-4 py-2 rounded-lg glow-effect"
        >
          {"<h1> Hello World </h1>"}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="text-4xl sm:text-6xl text-center font-light text-white leading-tight">
            Olá, eu sou{" "}
            <span className="gradient-text font-bold">Guilherme Henrique</span>
            <br />
            <TypeAnimation
              sequence={[
                "Desenvolvedor Frontend",
                2000,
                "Desenvolvedor Full Stack",
              ]}
              wrapper="strong"
              speed={50}
              className="font-bold text-violet-400"
              repeat={Infinity}
            />
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-white/90 sm:w-2/3 lg:w-1/2 text-center text-lg leading-relaxed"
        >
          Desenvolvedor Full Stack com foco em{" "}
          <span className="text-violet-400 font-semibold">
            React e TypeScript
          </span>
          , especializado em aplicações web modernas para{" "}
          <span className="text-violet-400 font-semibold">
            grandes empresas
          </span>{" "}
          e{" "}
          <span className="text-violet-400 font-semibold">
            eventos internacionais
          </span>
          .
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Link
            smooth={true}
            duration={500}
            to={"CardSobreMim"}
            className="text-white text-md bg-gradient-to-r from-violet-600 to-purple-600 px-24 py-3 rounded-lg font-medium hover:from-violet-700 hover:to-purple-700 shadow-lg hover:shadow-purple-500/50 duration-300 cursor-pointer inline-block"
          >
            Conhecer mais
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
        >
          <RedeSocial />
        </motion.div>
      </div>
    </section>
  );
}
