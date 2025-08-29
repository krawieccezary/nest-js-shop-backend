import { UserRole } from '@user/domain/user-role.enum';

export class RegisterUserDto {
  name: string;
  surname: string;
  email: string;
  password: string;
  confirmPassword: string;
  roles: Array<UserRole>;
}