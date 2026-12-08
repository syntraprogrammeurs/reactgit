import { INestApplication, ValidationPipe } from '@nestjs/common';

// Instellingen die zowel de echte server als de tests gebruiken.
export function configureApp(app: INestApplication): void {
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
}
