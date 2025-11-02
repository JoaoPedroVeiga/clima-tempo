import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { ConfigModule } from '@nestjs/config';
import { WeatherService } from './weather.service';
import { WeatherController } from './weather.controller';
import { OpenAIModule } from '../openai/openai.module'; // Importar novo módulo

@Module({
  imports: [
    HttpModule,
    ConfigModule,
    OpenAIModule, // Adicionar aqui
  ],
  providers: [WeatherService],
  controllers: [WeatherController],
})
export class WeatherModule {}
