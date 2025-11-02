export interface WeatherData {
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
}

export interface WeatherSummary {
  city: string;
  temp: number;
  desc: string;
}