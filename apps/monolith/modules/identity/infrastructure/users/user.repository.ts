import { Injectable } from '@nestjs/common';
import { User } from '../../domain/users/user';
import { IUserRepository } from '../../domain/users/user.repository.interface';
import { UserEntity } from './user.entity';
import { UserMapper } from './user.mapper';

@Injectable()
export class UserRepository implements IUserRepository {
  private readonly users: Map<string, UserEntity> = new Map();

  async findById(id: string): Promise<User | null> {
    const user = this.users.get(id);
    if (!user) {
      return null;
    }
    return Promise.resolve(UserMapper.fromPersistence(user));
  }

  async findByEmail(email: string): Promise<User | null> {
    const userEntity = Array.from(this.users.values()).find((user) => user.email === email);
    if (!userEntity) {
      return null;
    }
    const user = UserMapper.fromPersistence(userEntity);
    console.log({ entity: userEntity, target: user });
    return Promise.resolve(user);
  }

  async create(user: User): Promise<void> {
    const userEntity = UserMapper.toPersistence(user);
    this.users.set(user.id, userEntity);
    console.log({ entity: userEntity, target: user });
    return Promise.resolve();
  }

  async update(id: string, user: User): Promise<void> {
    const userEntity = UserMapper.toPersistence(user);
    this.users.set(id, userEntity);
    return Promise.resolve();
  }

  async delete(id: string): Promise<void> {
    this.users.delete(id);
    return Promise.resolve();
  }
}
