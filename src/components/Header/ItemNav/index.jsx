import { Link } from "react-scroll";
import { motion } from "framer-motion";

export function ItemNav({ text, nav }) {
  return (
    <motion.li whileHover={{ y: -2 }} transition={{ duration: 0.2 }}>
      <Link
        smooth={true}
        duration={500}
        to={nav}
        className="text-white font-medium hover:text-transparent hover:bg-gradient-to-r hover:from-violet-400 hover:to-purple-400 hover:bg-clip-text cursor-pointer duration-300 text-sm uppercase tracking-wide relative group"
      >
        {text}
        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-violet-600 to-purple-600 group-hover:w-full transition-all duration-300"></span>
      </Link>
    </motion.li>
  );
}
