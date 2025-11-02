import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config'; // Importar ConfigModule
import { WeatherModule } from './weather/weather.module';
import { PrismaModule } from 'prisma/prisma.module';
import { OpenAIModule } from './openai/openai.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      // Configurar globalmente
      isGlobal: true,
    }),
    PrismaModule,
    WeatherModule,
    OpenAIModule,
  ],
})
export class AppModule {}
