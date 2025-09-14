import { UserRole } from '@user/domain/user-role.enum';

export interface RegisterUserDto {
  name: string;
  surname: string;
  email: string;
  password: string;
  confirmPassword: string;
  roles?: UserRole[];
}