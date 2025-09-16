import { IUser } from '@cerberus/shared';

export interface IUserProps {
  id: string;
  email: string;
  password: string;
  name: string;
  avatar?: string;
  createdAt: Date;
  updatedAt?: Date;
}

export class User implements IUserProps, IUser {
  private constructor(
    public id: string,
    public email: string,
    public password: string,
    public name: string,
    public avatar?: string,
    public createdAt: Date = new Date(),
    public updatedAt?: Date,
  ) {}

  static create(props: Omit<IUserProps, 'createdAt' | 'updatedAt'>): User {
    return new User(props.id, props.email, props.password, props.name, props.avatar);
  }

  static fromPrimitives(props: IUserProps): User {
    return new User(props.id, props.email, props.password, props.name, props.avatar, props.createdAt, props.updatedAt);
  }

  updateAvatar(avatar: string): void {
    this.avatar = avatar;
    this.updatedAt = new Date();
  }

  toPrimitives(): IUserProps {
    return {
      id: this.id,
      email: this.email,
      name: this.name,
      password: this.password,
      avatar: this.avatar,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }
}
