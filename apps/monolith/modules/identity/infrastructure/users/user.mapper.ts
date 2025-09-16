import { User } from '../../domain/users/user';
import { UserEntity } from './user.entity';

export class UserMapper {
  static fromPersistence(user: UserEntity): User {
    return User.fromPrimitives({
      id: user.id,
      email: user.email,
      name: user.name,
      password: user.password,
      avatar: user.avatar,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    });
  }

  static toPersistence(user: User): UserEntity {
    return new UserEntity({
      id: user.id,
      email: user.email,
      password: user.password,
      name: user.name,
      avatar: user.avatar,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    });
  }
}
