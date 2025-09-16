export interface ICreateUserRequest {
  readonly email: string;
  readonly password: string;
  readonly name: string;
  readonly avatar?: string;
}
