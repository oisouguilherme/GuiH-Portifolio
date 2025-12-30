import Logo from "../../../assets/logo.png";
import { motion } from "framer-motion";

export function CardProjeto({ image, title, client, tec1, tec2, link }) {
  return (
    <motion.div className="text-white w-full sm:w-80 glass-effect rounded-2xl overflow-hidden cursor-pointer hover:glow-effect duration-300 border border-violet-500/20 group">
      <div className="p-6">
        <div className="flex justify-end gap-3 pb-4 text-sm flex-wrap">
          <span className="bg-gradient-to-r from-violet-600 to-purple-600 px-4 py-1.5 rounded-full text-white font-medium text-xs">
            {tec1}
          </span>
          <span className="bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-1.5 rounded-full text-white font-medium text-xs">
            {tec2}
          </span>
        </div>
        <div className="flex items-center gap-2 text-sm mb-3">
          <img src={Logo} alt={client} className="w-8" />
          <p className="text-gray-400 group-hover:text-violet-400 transition-colors">
            {client}
          </p>
        </div>
        <h2 className="text-xl font-bold mb-3 gradient-text">{title}</h2>
        <p className="text-sm text-gray-400 leading-relaxed">
          Projeto desenvolvido com foco em performance, UX e escalabilidade para
          atender grandes demandas.
        </p>
      </div>
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
        <img
          src={image}
          alt={title}
          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>
    </motion.div>
  );
}
