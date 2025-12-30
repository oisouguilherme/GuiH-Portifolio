import { motion } from "framer-motion";

export function Botao({ text, link }) {
  return (
    <motion.a
      whileHover={{ scale: 1.05, y: -3 }}
      whileTap={{ scale: 0.95 }}
      className="bg-gradient-to-r from-violet-600 to-purple-600 md:w-1/3 w-full py-4 rounded-xl text-center text-white font-bold hover:from-violet-700 hover:to-purple-700 duration-300 shadow-lg hover:shadow-purple-500/50 inline-block"
      href={link}
      target="_blank"
    >
      {text}
    </motion.a>
  );
}
