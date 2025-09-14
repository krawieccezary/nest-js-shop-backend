import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import cookieParser from 'cookie-parser';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.use(cookieParser());
  app.enableCors({
    origin: 'http://localhost:3001', // URL Twojej aplikacji Nuxt
    credentials: true, // Ważne dla cookies
  });
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
