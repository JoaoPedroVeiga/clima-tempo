'use client';

import { motion } from 'framer-motion';
import SearchForm from '@/components/SearchForm';
import CookieInfo from '@/components/CookieInfo';

export default function Home() {
  const exampleCities = ['São Paulo', 'New York', 'Londres', 'Tokyo'];

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-sky-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 text-gray-800 dark:text-gray-100 p-6 transition-colors duration-300">
      
      {/* Container principal */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="bg-white/30 dark:bg-gray-800/40 backdrop-blur-xl border border-white/20 rounded-3xl shadow-lg p-10 max-w-lg w-full text-center"
      >
        {/* Título */}
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-4xl font-bold mb-3 bg-gradient-to-r from-sky-500 to-indigo-500 bg-clip-text text-transparent"
        >
          🌤️ Clima Tempo
        </motion.h1>

        {/* Subtítulo */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-gray-700 dark:text-gray-300 mb-8"
        >
          Consulte a previsão do tempo para qualquer cidade 🌎
        </motion.p>

        {/* Formulário de busca */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <SearchForm />
        </motion.div>

        {/* Exemplo de cidades */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-10"
        >
          <p className="text-gray-600 dark:text-gray-300 mb-4">Experimente:</p>
          <div className="flex gap-3 justify-center flex-wrap">
            {exampleCities.map((city) => (
              <a
                key={city}
                href={`/weather/${encodeURIComponent(city)}`}
                className="px-4 py-2 bg-white/30 dark:bg-gray-700/40 text-gray-800 dark:text-gray-100 rounded-xl hover:bg-white/40 dark:hover:bg-gray-700/60 border border-white/20 transition-all shadow-sm"
              >
                {city}
              </a>
            ))}
          </div>
        </motion.div>
      </motion.div>

      <CookieInfo />

      {/* Rodapé */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1 }}
        className="mt-12 text-sm text-gray-500 dark:text-gray-400 text-center"
      >
        © 2025 Clima Tempo — Desenvolvido por João Pedro
      </motion.footer>
    </main>
  );
}
