import logo from "../../assets/logo.png";
import { ItemNav } from "./ItemNav";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.section
      id="Header"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`py-6 fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass-effect shadow-2xl backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 flex justify-between items-center">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="text-white flex items-center gap-2 font-bold text-xl"
        >
          <motion.svg
            xmlns="http://www.w3.org/2000/svg"
            width="38"
            height="38"
            fill="#8b5cf6"
            className="bi bi-code-slash"
            viewBox="0 0 16 16"
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
          >
            <path d="M10.478 1.647a.5.5 0 1 0-.956-.294l-4 13a.5.5 0 0 0 .956.294l4-13zM4.854 4.146a.5.5 0 0 1 0 .708L1.707 8l3.147 3.146a.5.5 0 0 1-.708.708l-3.5-3.5a.5.5 0 0 1 0-.708l3.5-3.5a.5.5 0 0 1 .708 0zm6.292 0a.5.5 0 0 0 0 .708L14.293 8l-3.147 3.146a.5.5 0 0 0 .708.708l3.5-3.5a.5.5 0 0 0 0-.708l-3.5-3.5a.5.5 0 0 0-.708 0z" />
          </motion.svg>
          <p className="gradient-text">Guilherme H.</p>
        </motion.div>
        <ul className="sm:flex space-x-8 hidden">
          <ItemNav text={"Início"} nav={""} />
          <ItemNav text={"Sobre Mim"} nav={"CardSobreMim"} />
          <ItemNav text={"Experiência"} nav={"Experiencia"} />
          <ItemNav text={"Projetos"} nav={"Projetos"} />
          <ItemNav text={"Qualificações"} nav={"Conhecimentos"} />
        </ul>
      </div>
    </motion.section>
  );
}
