import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Habilitar CORS si es necesario
  app.enableCors();

  // Habilitar pipes de validación global
  app.useGlobalPipes(new ValidationPipe());

  // Configuración de Swagger
  const config = new DocumentBuilder()
    .setTitle('Backend Template API')
    .setDescription('Documentación completa de la API del template backend')
    .setVersion('1.0')
    .addTag('app', 'Endpoints principales de la aplicación')
    .addBearerAuth() // Para autenticación JWT si la necesitas más adelante
    .build();

  // Crea el documento y lo asocia al módulo Swagger
  const document = SwaggerModule.createDocument(app, config);

  // Define la ruta donde se sirve la UI de Swagger
  SwaggerModule.setup('api', app, document);

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
