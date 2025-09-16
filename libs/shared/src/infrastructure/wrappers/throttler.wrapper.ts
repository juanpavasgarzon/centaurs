import { ThrottlerModule } from '@nestjs/throttler';

export class ThrottlerWrapper {
  static forRoot() {
    return ThrottlerModule.forRoot({
      throttlers: [
        {
          name: 'default',
          ttl: 60000,
          limit: 100,
        },
      ],
    });
  }
}
