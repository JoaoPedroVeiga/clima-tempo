import { WeatherData } from '@/types/weather';

interface WeatherCardProps {
  weather: WeatherData;
}

export default function WeatherCard({ weather }: WeatherCardProps) {
  const formatDate = (timestamp: number) => {
    return new Date(timestamp * 1000).toLocaleString('pt-BR');
  };

  const getWeatherIcon = (icon: string) => {
    return `https://openweathermap.org/img/wn/${icon}@2x.png`;
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 max-w-md w-full">
      {/* Cabeçalho */}
      <div className="flex justify-between items-start mb-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            {weather.city}, {weather.country}
          </h2>
          <p className="text-gray-600 text-sm">
            Atualizado em: {formatDate(weather.timestamp)}
          </p>
        </div>
        {weather.icon && (
          <img
            src={getWeatherIcon(weather.icon)}
            alt={weather.weather_description}
            className="w-16 h-16"
          />
        )}
      </div>

      {/* Temperatura */}
      <div className="text-center mb-6">
        <p className="text-5xl font-bold text-gray-800 mb-2">
          {Math.round(weather.temp)}°C
        </p>
        <p className="text-gray-600">
          Sensação térmica: {Math.round(weather.feels_like)}°C
        </p>
        <p className="text-lg capitalize text-gray-700">
          {weather.weather_description}
        </p>
      </div>

      {/* Detalhes */}
      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200">
        <div className="text-center">
          <p className="text-sm text-gray-600">Umidade</p>
          <p className="text-xl font-semibold text-gray-800">
            {weather.humidity}%
          </p>
        </div>
        <div className="text-center">
          <p className="text-sm text-gray-600">Vento</p>
          <p className="text-xl font-semibold text-gray-800">
            {weather.wind_speed} m/s
          </p>
        </div>
      </div>
    </div>
  );
}