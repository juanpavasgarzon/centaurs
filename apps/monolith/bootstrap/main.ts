import { NestFactory } from '@nestjs/core';
import compression from 'compression';
import helmet from 'helmet';
import { ModulesModule } from '../modules/modules.module';

async function bootstrap() {
  const app = await NestFactory.create(ModulesModule);
  app.use(compression());
  app.use(helmet());
  app.enableCors();
  app.setGlobalPrefix('api');

  await app.listen(3000);
}

void bootstrap();
