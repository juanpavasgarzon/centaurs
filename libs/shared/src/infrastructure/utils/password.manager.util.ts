import { compare as bcryptCompare, hash as bcryptHash } from 'bcrypt';

export class PasswordManager {
  static async hash(password: string) {
    return await bcryptHash(password, 10);
  }

  static async compare(password: string, hash: string) {
    return await bcryptCompare(password, hash);
  }
}
