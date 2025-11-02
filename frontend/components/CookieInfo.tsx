'use client';

import { useEffect, useState } from 'react';
import { weatherApi } from '@/utils/api';
import { WeatherSummary } from '@/types/weather';
import { motion } from 'framer-motion';
import { Clock, MapPin, ThermometerSun } from 'lucide-react';

export default function CookieInfo() {
  const [lastCity, setLastCity] = useState<string | null>(null);
  const [lastWeather, setLastWeather] = useState<WeatherSummary | null>(null);

  useEffect(() => {
    const city = weatherApi.getLastCity();
    const weather = weatherApi.getLastWeatherSummary();

    // ✅ Decodifica o nome da cidade, caso esteja codificado
    setLastCity(city ? decodeURIComponent(city) : null);
    setLastWeather(weather);
  }, []);

  if (!lastCity && !lastWeather) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-md mx-auto bg-white/30 dark:bg-gray-800/40 backdrop-blur-xl border border-white/20 rounded-2xl shadow-lg p-6 mt-6 text-gray-800 dark:text-gray-100"
    >
      <div className="flex items-center gap-2 mb-3">
        <Clock className="w-5 h-5 text-sky-500" />
        <h3 className="font-semibold text-lg">Última consulta</h3>
      </div>

      <div className="space-y-2 text-sm">
        {lastCity && (
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-sky-500" />
            <p>
              <span className="font-medium">Cidade:</span> {lastCity}
            </p>
          </div>
        )}

        {lastWeather && (
          <div className="flex items-center gap-2">
            <ThermometerSun className="w-4 h-4 text-sky-500" />
            <p>
              <span className="font-medium">Temperatura:</span>{' '}
              {Math.round(lastWeather.temp)}°C —{' '}
              <span className="capitalize">{lastWeather.desc}</span>
            </p>
          </div>
        )}
      </div>

      <p className="text-xs text-gray-500 dark:text-gray-400 mt-4 italic">
        Essas informações foram salvas a partir da sua última visita.
      </p>
    </motion.div>
  );
}
