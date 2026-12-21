import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import helmet from 'helmet';
import { AppModule } from './app.module';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.use(helmet());

  // [Jurnal Modul 15 - Bagian A.1 | TP Soal 3 (No. 1 & 2) - CORS dari Environment]
  // Asal yang diizinkan dibaca dari env. Boleh lebih dari satu, dipisah koma.
  // Lokal: "http://localhost:5173". Produksi: domain Vercel (diatur di Bagian E).
  const corsOrigin = process.env.CORS_ORIGIN?.split(',').map((o) => o.trim());
  app.enableCors({ origin: corsOrigin ?? 'http://localhost:5173' });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  app.useGlobalFilters(new HttpExceptionFilter());

  // [Jurnal Modul 15 - Bagian A.1 | TP Soal 3 (No. 3 & 4) - PORT dari Environment]
  // Render (dan platform lain) menyuntikkan PORT lewat environment variable.
  const port = process.env.PORT ?? 3001;
  await app.listen(port);
}
bootstrap();
