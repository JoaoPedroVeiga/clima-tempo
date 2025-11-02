'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { weatherApi } from '@/utils/api';
import { WeatherData } from '@/types/weather';
import Link from 'next/link';
import SearchForm from '@/components/SearchForm';

// Função para obter ícone baseado na condição climática (fallback)
const getWeatherIcon = (weather: WeatherData | null) => {
  if (weather?.icon) {
    return `https://openweathermap.org/img/wn/${weather.icon}@2x.png`;
  }

  if (!weather?.weather_description) return '🌤️';

  const condition = weather.weather_description.toLowerCase();
  if (condition.includes('clear')) return '☀️';
  if (condition.includes('cloud')) return '☁️';
  if (condition.includes('rain')) return '🌧️';
  if (condition.includes('snow')) return '❄️';
  if (condition.includes('thunder')) return '⛈️';
  if (condition.includes('drizzle')) return '🌦️';
  if (condition.includes('mist') || condition.includes('fog')) return '🌫️';

  return '🌤️';
};

// Função para formatar data
const formatDate = (timestamp: number) => {
  return new Date(timestamp * 1000).toLocaleString('pt-BR');
};

// Componente para exibir as dicas da IA
const AIAdviceSection = ({ advice }: { advice: any }) => {
  if (!advice) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 backdrop-blur-xl rounded-2xl shadow-lg p-6 max-w-md w-full border border-blue-200/30 dark:border-blue-700/30 mt-6"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
          <span className="text-white text-sm">AI</span>
        </div>
        <h3 className="text-xl font-bold text-blue-800 dark:text-blue-200">
          Recomendações Inteligentes
        </h3>
      </div>

      {/* Conselho Principal */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="mb-6"
      >
        <p className="text-blue-700 dark:text-blue-300 text-lg leading-relaxed">
          {advice.advice}
        </p>
      </motion.div>

      <div className="grid gap-4">
        {/* Vestuário */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="flex items-start gap-3"
        >
          <div className="w-6 h-6 bg-blue-100 dark:bg-blue-800 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
            <span className="text-blue-600 dark:text-blue-300 text-sm">👕</span>
          </div>
          <div>
            <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-1">
              Vestuário
            </h4>
            <p className="text-blue-700 dark:text-blue-300 text-sm">
              {advice.clothing}
            </p>
          </div>
        </motion.div>

        {/* Dicas de Saúde */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="flex items-start gap-3"
        >
          <div className="w-6 h-6 bg-green-100 dark:bg-green-800 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
            <span className="text-green-600 dark:text-green-300 text-sm">💚</span>
          </div>
          <div>
            <h4 className="font-semibold text-green-800 dark:text-green-200 mb-1">
              Saúde
            </h4>
            <ul className="text-green-700 dark:text-green-300 text-sm space-y-1">
              {advice.health_tips.map((tip: string, index: number) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">•</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* Atividades */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="flex items-start gap-3"
        >
          <div className="w-6 h-6 bg-orange-100 dark:bg-orange-800 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
            <span className="text-orange-600 dark:text-orange-300 text-sm">🎯</span>
          </div>
          <div>
            <h4 className="font-semibold text-orange-800 dark:text-orange-200 mb-1">
              Atividades
            </h4>
            <ul className="text-orange-700 dark:text-orange-300 text-sm space-y-1">
              {advice.activities.map((activity: string, index: number) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-orange-500 mt-1">•</span>
                  {activity}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

// Card principal com design glassmorphism
const WeatherCard = ({ weather }: { weather: WeatherData }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="bg-white/30 dark:bg-gray-800/40 backdrop-blur-xl rounded-2xl shadow-lg p-6 max-w-md w-full border border-white/20 text-center"
    >
      <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-2">
        {weather.city}, {weather.country}
      </h2>
      <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
        Atualizado em: {formatDate(weather.timestamp)}
      </p>

      {weather.icon && (
        <motion.img
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3 }}
          src={getWeatherIcon(weather)}
          alt={weather.weather_description}
          className="w-20 h-20 mx-auto mb-4"
        />
      )}

      <p className="text-6xl font-bold text-sky-500 mb-2">
        {Math.round(weather.temp)}°C
      </p>
      <p className="text-gray-600 dark:text-gray-300">
        Sensação térmica: {Math.round(weather.feels_like)}°C
      </p>
      <p className="text-lg capitalize text-gray-700 dark:text-gray-200 mt-2 mb-6">
        {weather.weather_description}
      </p>

      <div className="grid grid-cols-2 gap-4 border-t border-white/20 pt-4">
        <div>
          <p className="text-sm text-gray-600 dark:text-gray-300">Umidade</p>
          <p className="text-xl font-semibold text-sky-500">{weather.humidity}%</p>
        </div>
        <div>
          <p className="text-sm text-gray-600 dark:text-gray-300">Vento</p>
          <p className="text-xl font-semibold text-sky-500">{weather.wind_speed} m/s</p>
        </div>
      </div>
    </motion.div>
  );
};

export default function CityWeatherPage() {
  const params = useParams();
  const router = useRouter();
  const city = decodeURIComponent(params.city as string);

  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await weatherApi.getWeather(city);
        setWeather(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Erro ao buscar dados meteorológicos');
      } finally {
        setLoading(false);
      }
    };

    if (city) fetchWeather();
  }, [city]);

  const handleRetry = () => {
    router.refresh();
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-sky-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 text-gray-800 dark:text-gray-100 p-4 transition-colors duration-300">
      {/* Cabeçalho */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <Link
          href="/"
          className="text-sky-500 hover:text-sky-600 transition-colors font-semibold"
        >
          ← Voltar para Home
        </Link>
        <h1 className="text-3xl font-bold mt-2 bg-gradient-to-r from-sky-500 to-indigo-500 bg-clip-text text-transparent">
          ☀️ Clima em {city}
        </h1>
      </motion.header>

      {/* Buscador */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="w-full max-w-md mb-8 bg-white/30 dark:bg-gray-800/40 backdrop-blur-xl border border-white/20 rounded-2xl p-4 shadow-md"
      >
        <SearchForm />
      </motion.div>

      {/* Conteúdo principal */}
      <AnimatePresence mode="wait">
        {loading && (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-center"
          >
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sky-500 mx-auto mb-4"></div>
            <p className="text-gray-600 dark:text-gray-300">
              Carregando dados meteorológicos...
            </p>
          </motion.div>
        )}

        {error && (
          <motion.div
            key="error"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl p-6 text-center max-w-md backdrop-blur-sm"
          >
            <div className="text-4xl mb-4">⚠️</div>
            <p className="text-red-800 dark:text-red-200 font-semibold mb-4">
              Erro: {error}
            </p>
            <button
              onClick={handleRetry}
              className="px-6 py-3 bg-red-500 text-white rounded-2xl hover:bg-red-600 transition-colors font-medium"
            >
              Tentar Novamente
            </button>
          </motion.div>
        )}

        {weather && !loading && (
          <motion.div
            key="weather"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center"
          >
            <WeatherCard weather={weather} />
            
            {/* Seção de Recomendações da IA */}
            {weather.advice && (
              <AIAdviceSection advice={weather.advice} />
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.8 }}
        className="mt-12 text-center text-sm text-gray-500 dark:text-gray-400"
      >
        © 2025 Clima Tempo — Desenvolvido por João Pedro
      </motion.footer>
    </div>
  );
}