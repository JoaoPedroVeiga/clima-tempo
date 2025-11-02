'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';

export default function SearchForm() {
  const [city, setCity] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!city.trim()) return;

    setLoading(true);
    try {
      router.push(`/weather/${encodeURIComponent(city.trim())}`);
    } catch (error) {
      console.error('Erro ao buscar cidade:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-md mx-auto"
    >
      <div className="relative flex items-center">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Digite o nome da cidade..."
          disabled={loading}
          className="w-full px-5 py-3 pr-12 text-gray-800 dark:text-gray-100 bg-white/40 dark:bg-gray-800/50 backdrop-blur-xl rounded-2xl border border-white/20 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-400 transition-all shadow-md"
        />

        <button
          type="submit"
          disabled={loading || !city.trim()}
          className="absolute right-3 bg-gradient-to-r from-sky-500 to-indigo-500 text-white p-2 rounded-xl hover:from-sky-600 hover:to-indigo-600 disabled:opacity-50 transition-all shadow-sm"
        >
          {loading ? (
            <motion.div
              className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"
            />
          ) : (
            <Search size={20} />
          )}
        </button>
      </div>
    </motion.form>
  );
}
