import {
  Controller,
  Get,
  Param,
  Res,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { WeatherService } from './weather.service';
import { Response } from 'express';
import { MappedWeather } from './weather.types';

interface WeatherSummary {
  city: string;
  temp: number;
  desc: string;
}

@Controller('weather')
export class WeatherController {
  constructor(private readonly weatherService: WeatherService) {}

  @Get(':city')
  async getWeather(
    @Param('city') city: string,
    @Res({ passthrough: true }) res: Response,
  ): Promise<MappedWeather> {
    try {
      const weather: MappedWeather =
        await this.weatherService.getCurrentByCity(city);

      // Salvar a última cidade consultada num cookie
      res.cookie('lastCity', weather.city, {
        httpOnly: false,
        maxAge: 1000 * 60 * 60 * 24 * 7, // 7 dias
        sameSite: 'lax',
      });

      // Cookie com resumo pequeno
      const summary: WeatherSummary = {
        city: weather.city,
        temp: weather.temp,
        desc: weather.weather_description,
      };

      res.cookie('lastWeatherSummary', JSON.stringify(summary), {
        httpOnly: false,
        maxAge: 1000 * 60 * 60 * 24,
        sameSite: 'lax',
      });

      return weather;
    } catch (error: unknown) {
      if (error instanceof HttpException) {
        throw error;
      }

      throw new HttpException(
        'Não foi possível buscar o clima.',
        HttpStatus.BAD_GATEWAY,
      );
    }
  }
}
