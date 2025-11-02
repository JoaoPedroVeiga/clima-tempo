import { Injectable, Logger, HttpException, HttpStatus } from '@nestjs/common';
import { firstValueFrom } from 'rxjs';
import { HttpService } from '@nestjs/axios';
import { AxiosResponse, AxiosError } from 'axios';
import { ConfigService } from '@nestjs/config';
import { OpenAIService } from '../openai/openai.service';
import { WeatherResponse, MappedWeather } from './weather.types';

@Injectable()
export class WeatherService {
  private readonly logger = new Logger(WeatherService.name);
  private readonly baseUrl = 'https://api.openweathermap.org/data/2.5/weather';

  constructor(
    private readonly http: HttpService,
    private readonly configService: ConfigService,
    private readonly openAIService: OpenAIService,
  ) {}

  async getCurrentByCity(city: string): Promise<MappedWeather> {
    const apiKey = this.configService.get<string>('OPENWEATHER_API_KEY');

    if (!apiKey) {
      throw new HttpException(
        'API key não configurada',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }

    // 1. Normaliza o nome da cidade
    const normalizedCity = this.normalizeCityName(city);

    // 2. Adiciona código do país se necessário (NOVO)
    const searchQuery = this.addCountryCode(normalizedCity);

    const url = `${this.baseUrl}?q=${encodeURIComponent(searchQuery)}&appid=${apiKey}&units=metric&lang=pt_br`;

    this.logger.debug(`Buscando clima para: ${searchQuery}`);
    this.logger.debug(`Trying URL: ${url.replace(apiKey, '***')}`);

    try {
      const response: AxiosResponse<WeatherResponse> = await firstValueFrom(
        this.http.get<WeatherResponse>(url),
      );

      const weatherData = this.mapWeatherData(response.data);

      // Gerar conselho da OpenAI
      try {
        const advice =
          await this.openAIService.generateWeatherAdvice(weatherData);
        weatherData.advice = advice;
      } catch (adviceError) {
        this.logger.warn(
          'Não foi possível gerar conselho, continuando sem ele',
        );
        // Continua sem o conselho se houver erro
      }

      return weatherData;
    } catch (error: unknown) {
      return this.handleWeatherError(error, city);
    }
  }

  private normalizeCityName(city: string): string {
    // Remove acentos e normaliza
    const normalized = city
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/_/g, ' ')
      .trim();

    return normalized;
  }

  // NOVO MÉTODO: Adiciona código do país para cidades ambíguas
  private addCountryCode(city: string): string {
    const normalizedCity = city.toLowerCase().trim();

    // Lista de cidades brasileiras que frequentemente causam confusão
    const brazilianCities = [
      'salvador',
      'rio',
      'são paulo',
      'sao paulo',
      'brasilia',
      'brasília',
      'fortaleza',
      'recife',
      'belo horizonte',
      'manaus',
      'curitiba',
      'porto alegre',
      'belém',
      'goiania',
      'guarulhos',
      'campinas',
      'são luis',
      'sao luis',
      'natal',
      'teresina',
      'joão pessoa',
      'joao pessoa',
      'maceió',
      'maceio',
      'campo grande',
      'olinda',
      'florianopolis',
      'vitória',
      'vitoria',
      'joinville',
      'santos',
      'ribeirão preto',
      'ribeirao preto',
    ];

    // Cidades específicas que precisam de tratamento especial
    const specialMappings: { [key: string]: string } = {
      salvador: 'salvador,br',
      rio: 'rio de janeiro,br', // Para evitar Rio (Itália, etc)
      porto: 'porto alegre,br', // Para evitar Porto (Portugal)
      santos: 'santos,br', // Para evitar Santos (Colômbia, etc)
      natal: 'natal,br', // Para evitar Natal (África do Sul)
      olinda: 'olinda,br', // Cidade única no Brasil
      brasilia: 'brasilia,br',
      brasília: 'brasilia,br',
    };

    // Primeiro verifica mapeamentos especiais
    if (specialMappings[normalizedCity]) {
      return specialMappings[normalizedCity];
    }

    // Depois verifica se é uma cidade brasileira conhecida
    if (brazilianCities.includes(normalizedCity)) {
      return `${city},br`;
    }

    // Se não for uma cidade problemática, retorna sem alteração
    return city;
  }

  private mapWeatherData(data: WeatherResponse): MappedWeather {
    return {
      city: data.name,
      country: data.sys?.country || '',
      temp: data.main?.temp || 0,
      feels_like: data.main?.feels_like || 0,
      humidity: data.main?.humidity || 0,
      wind_speed: data.wind?.speed || 0,
      weather_main: data.weather?.[0]?.main || '',
      weather_description: data.weather?.[0]?.description || '',
      icon: data.weather?.[0]?.icon || '',
      timestamp: data.dt,
    };
  }

  private handleWeatherError(error: unknown, city: string): never {
    const axiosError = error as AxiosError;

    this.logger.error(`Erro para ${city}: ${axiosError.message}`);
    this.logger.error(`Status: ${axiosError.response?.status}`);

    // Tratamento seguro para a propriedade data
    if (axiosError.response?.data) {
      try {
        this.logger.error(`Data: ${JSON.stringify(axiosError.response.data)}`);
      } catch {
        this.logger.error(`Data: [Não foi possível serializar]`);
      }
    }

    if (axiosError.response?.status === 401) {
      throw new HttpException(
        'API key inválida',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    } else if (axiosError.response?.status === 404) {
      // Mensagem mais específica para cidade não encontrada (ATUALIZADA)
      throw new HttpException(
        `Cidade "${city}" não encontrada. Tente especificar o país (ex: "Salvador, BR").`,
        HttpStatus.NOT_FOUND,
      );
    } else if (axiosError.response?.status === 429) {
      throw new HttpException(
        'Limite de requisições excedido',
        HttpStatus.TOO_MANY_REQUESTS,
      );
    } else {
      throw new HttpException(
        'Erro ao buscar dados do clima',
        HttpStatus.BAD_GATEWAY,
      );
    }
  }
}
