import { ConfigModule } from '@nestjs/config';

export class ConfigWrapper {
  static forRoot() {
    return ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env', '.env.local'],
    });
  }
}
