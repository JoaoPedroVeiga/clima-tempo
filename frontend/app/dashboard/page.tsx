'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SearchForm from '@/components/SearchForm';
import WeatherCard from '@/components/WeatherCard';

import { weatherApi } from '@/utils/api';
import { WeatherData } from '@/types/weather';
import AIAnalysis from '@/components/AIAnalysis';
import HistoryPanel from '@/components/HistoryPanel';

interface EnhancedWeatherData extends WeatherData {
  aiAnalysis?: {
    analysis: string;
    recommendations: string[];
    mood: 'positive' | 'neutral' | 'negative';
    activities: string[];
  };
}

export default function Dashboard() {
  const [weather, setWeather] = useState<EnhancedWeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<any[]>([]);
  const [userId] = useState('user-' + Math.random().toString(36).substr(2, 9));

  useEffect(() => {
    loadHistory();
    loadLastCity();
  }, []);

  const loadHistory = async () => {
    try {
      const recent = await weatherApi.getHistory(userId);
      setHistory(recent);
    } catch (err) {
      console.log('Erro ao carregar histórico:', err);
    }
  };

  const loadLastCity = async () => {
    const lastCity = weatherApi.getLastCity();
    if (lastCity) {
      await handleSearch(lastCity);
    }
  };

  const handleSearch = async (city: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await weatherApi.getWeather(city, userId);
      setWeather(data);
      await loadHistory(); // Atualiza histórico
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao buscar clima');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
            🌤️ Assistente de Clima Inteligente
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Clima atual + Análise IA + Recomendações personalizadas
          </p>
        </motion.header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Coluna principal */}
          <div className="lg:col-span-2 space-y-6">
            {/* Buscador */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white/70 dark:bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-white/20 shadow-lg"
            >
              <SearchForm onSearch={handleSearch} loading={loading} />
            </motion.div>

            {/* Card do Clima */}
            <AnimatePresence mode="wait">
              {loading && (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-white/70 dark:bg-gray-800/50 backdrop-blur-lg rounded-2xl p-8 text-center"
                >
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
                  <p className="text-gray-600 dark:text-gray-300">
                    Analisando condições climáticas...
                  </p>
                </motion.div>
              )}

              {error && (
                <motion.div
                  key="error"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl p-6 text-center"
                >
                  <div className="text-4xl mb-4">⚠️</div>
                  <p className="text-red-800 dark:text-red-200 font-semibold mb-4">
                    {error}
                  </p>
                  <button
                    onClick={() => handleSearch(weather?.city || 'São Paulo')}
                    className="px-6 py-3 bg-red-500 text-white rounded-2xl hover:bg-red-600 transition-colors"
                  >
                    Tentar Novamente
                  </button>
                </motion.div>
              )}

              {weather && (
                <motion.div
                  key="weather"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <WeatherCard weather={weather} />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Análise da IA */}
            {weather?.aiAnalysis && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <AIAnalysis analysis={weather.aiAnalysis} />
              </motion.div>
            )}
          </div>

          {/* Sidebar - Histórico */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <HistoryPanel
                history={history} 
                onSelectCity={handleSearch}
                loading={loading}
              />
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}