import { Injectable, Logger, HttpException, HttpStatus } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import OpenAI from 'openai';
import { WeatherAdvice } from '../weather/weather.types';

@Injectable()
export class OpenAIService {
  private readonly logger = new Logger(OpenAIService.name);
  private openai: OpenAI;

  constructor(private readonly configService: ConfigService) {
    const apiKey = this.configService.get<string>('OPENAI_API_KEY');

    if (!apiKey) {
      throw new Error('OPENAI_API_KEY não configurada');
    }

    this.openai = new OpenAI({
      apiKey: apiKey,
    });
  }

  async generateWeatherAdvice(weatherData: {
    city: string;
    temp: number;
    feels_like: number;
    humidity: number;
    wind_speed: number;
    weather_description: string;
    weather_main: string;
  }): Promise<WeatherAdvice> {
    const prompt = this.buildWeatherPrompt(weatherData);

    try {
      const completion = await this.openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content:
              'Você é um assistente meteorológico especializado em dar conselhos práticos sobre vestuário, saúde e atividades baseados nas condições climáticas. Responda sempre em português brasileiro.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        temperature: 0.7,
        max_tokens: 500,
      });

      const response = completion.choices[0]?.message?.content;

      if (!response) {
        throw new Error('Resposta vazia da OpenAI');
      }

      return this.parseAdviceResponse(response);
    } catch (error) {
      this.logger.error(`Erro ao gerar conselho: ${error.message}`);
      return this.getFallbackAdvice(weatherData);
    }
  }

  private buildWeatherPrompt(weatherData: any): string {
    return `
Com base nas seguintes condições meteorológicas para ${weatherData.city}, gere um conselho personalizado em português brasileiro:

- Temperatura: ${weatherData.temp}°C
- Sensação térmica: ${weatherData.feels_like}°C
- Umidade: ${weatherData.humidity}%
- Velocidade do vento: ${weatherData.wind_speed} m/s
- Condição: ${weatherData.weather_description}

Por favor, retorne um JSON com a seguinte estrutura:
{
  "advice": "Conselho geral sobre o clima",
  "clothing": "Recomendações de vestuário",
  "health_tips": ["Dica 1", "Dica 2", "Dica 3"],
  "activities": ["Atividade 1", "Atividade 2", "Atividade 3"]
}

Mantenha as respostas práticas, úteis e focadas no bem-estar do usuário.
    `;
  }

  private parseAdviceResponse(response: string): WeatherAdvice {
    try {
      // Tenta extrair JSON da resposta
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }

      // Fallback se não conseguir parsear JSON
      return {
        advice: response,
        clothing: 'Use roupas apropriadas para a temperatura atual',
        health_tips: ['Mantenha-se hidratado', 'Proteja-se do sol'],
        activities: ['Aproveite o dia conforme o clima'],
      };
    } catch (error) {
      this.logger.warn('Falha ao parsear resposta da OpenAI, usando fallback');
      return this.getFallbackAdvice({});
    }
  }

  private getFallbackAdvice(weatherData: any): WeatherAdvice {
    // Conselhos fallback baseados na temperatura
    const temp = weatherData.temp || 20;

    if (temp > 30) {
      return {
        advice: 'Dia muito quente! Tome cuidado com o calor intenso.',
        clothing: 'Use roupas leves, claras e de algodão',
        health_tips: [
          'Beba muita água',
          'Use protetor solar',
          'Evite exposição prolongada ao sol',
        ],
        activities: ['Piscina', 'Praia', 'Atividades em ambientes frescos'],
      };
    } else if (temp < 10) {
      return {
        advice: 'Dia frio! Mantenha-se aquecido.',
        clothing: 'Use casaco, cachecol e luvas se necessário',
        health_tips: [
          'Mantenha-se aquecido',
          'Beba líquidos quentes',
          'Cuidado com gripes',
        ],
        activities: ['Atividades indoor', 'Sauna', 'Leitura em casa'],
      };
    } else {
      return {
        advice: 'Clima agradável! Aproveite o dia.',
        clothing: 'Roupas confortáveis e um casaco leve',
        health_tips: ['Mantenha-se hidratado', 'Aproveite o ar livre'],
        activities: ['Caminhada', 'Piquenique', 'Esportes ao ar livre'],
      };
    }
  }
}
