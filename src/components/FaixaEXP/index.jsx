import { Exp } from "./EXP";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

export function FaixaEXP() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <div className="bg-gradient-to-b from-black via-purple-950/5 to-black py-20">
      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        className="max-w-6xl mx-auto px-4 flex flex-wrap justify-center gap-8"
      >
        <motion.div variants={itemVariants}>
          <Exp
            plus={"+"}
            time="40"
            text="Aplicações desenvolvidas em 2025 para grandes empresas e eventos."
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <Exp
            plus={"+"}
            complement={"anos"}
            time="4"
            text="Anos de experiência no mercado como desenvolvedor Full Stack."
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <Exp
            time="100"
            complement={"%"}
            text="Comprometimento com qualidade, UX e performance em cada projeto."
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <Exp
            plus={"+"}
            time="2"
            text="Empresas de grande porte atendidas simultaneamente com excelência."
          />
        </motion.div>
      </motion.div>
    </div>
  );
}
