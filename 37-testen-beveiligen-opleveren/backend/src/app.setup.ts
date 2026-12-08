import { INestApplication, ValidationPipe } from '@nestjs/common';
import helmet from 'helmet';

// Instellingen die zowel de echte server als de tests gebruiken.
export function configureApp(app: INestApplication): void {
  // Zet beveiligingsheaders op elke response.
  app.use(helmet());

  app.enableCors({
    origin: process.env.FRONTEND_URL ?? 'http://localhost:5173',
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
}
