export interface WeatherResponse {
  name: string;
  sys: {
    country: string;
  };
  main: {
    temp: number;
    feels_like: number;
    humidity: number;
  };
  wind: {
    speed: number;
  };
  weather: Array<{
    main: string;
    description: string;
    icon: string;
  }>;
  dt: number;
}

export interface WeatherAdvice {
  advice: string;
  clothing: string;
  health_tips: string[];
  activities: string[];
}

export interface MappedWeather {
  city: string;
  country: string;
  temp: number;
  feels_like: number;
  humidity: number;
  wind_speed: number;
  weather_main: string;
  weather_description: string;
  icon: string;
  timestamp: number;
  advice?: WeatherAdvice;
}

export interface WeatherError extends Error {
  response?: {
    data?: any;
    status?: number;
  };
}
