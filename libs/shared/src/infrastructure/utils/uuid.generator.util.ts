import { v4 } from 'uuid';

export class UuidGenerator {
  static generate(): string {
    return v4();
  }
}
