import {
  IconEmail,
  IconLinkedIn,
  IconLocation,
  IconWhatsApp,
} from "../../assets/Icons";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

export function Networking() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <div className="bg-[url('/bg2.webp')] bg-cover text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-purple-900/20 to-black opacity-95"></div>
      <div className="absolute top-0 left-0 w-96 h-96 bg-violet-700 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse"></div>

      <div className="relative z-10 py-20 px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-white font-black text-5xl pl-4 max-w-6xl mx-auto mb-12">
            <span className="gradient-text">Vamos conversar?</span>
            <div className="h-1 w-24 bg-gradient-to-r from-violet-600 to-purple-600 rounded mt-4"></div>
          </h2>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-effect p-10 md:w-2/3 lg:w-1/2 rounded-2xl hover:glow-effect transition-all duration-300"
          >
            <h3 className="text-3xl font-bold mb-4 gradient-text">
              Vamos Conversar!
            </h3>
            <p className="text-gray-300 leading-relaxed mb-8">
              Estou aqui para ouvir sobre o seu projeto e oferecer soluções
              personalizadas.{" "}
              <span className="font-semibold text-violet-400">
                Vamos iniciar essa parceria de sucesso!
              </span>
            </p>
            <div className="space-y-6 pt-4">
              <motion.a
                whileHover={{ x: 10 }}
                target="_blank"
                href="https://wa.me/5538998542256"
                className="flex items-center gap-4 group"
              >
                <div className="p-3 rounded-lg bg-gradient-to-r from-violet-600 to-purple-600 group-hover:scale-110 transition-transform">
                  <IconWhatsApp />
                </div>
                <p className="group-hover:text-violet-400 transition-colors">
                  (38) 99854-2256
                </p>
              </motion.a>
              <motion.div
                whileHover={{ x: 10 }}
                className="flex items-center gap-4 group"
              >
                <div className="p-3 rounded-lg bg-gradient-to-r from-violet-600 to-purple-600 group-hover:scale-110 transition-transform">
                  <IconEmail />
                </div>
                <p className="group-hover:text-violet-400 transition-colors">
                  gh.dourado77@gmail.com
                </p>
              </motion.div>
              <motion.a
                whileHover={{ x: 10 }}
                target="_blank"
                href="https://www.linkedin.com/in/guilhermeh-frontend/"
                className="flex items-center gap-4 group"
              >
                <div className="p-3 rounded-lg bg-gradient-to-r from-violet-600 to-purple-600 group-hover:scale-110 transition-transform">
                  <IconLinkedIn />
                </div>
                <p className="group-hover:text-violet-400 transition-colors">
                  Guilherme Henrique
                </p>
              </motion.a>
              <motion.div
                whileHover={{ x: 10 }}
                className="flex items-center gap-4 group"
              >
                <div className="p-3 rounded-lg bg-gradient-to-r from-violet-600 to-purple-600 group-hover:scale-110 transition-transform">
                  <IconLocation />
                </div>
                <p className="group-hover:text-violet-400 transition-colors">
                  Buritis-MG | Brasil
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
