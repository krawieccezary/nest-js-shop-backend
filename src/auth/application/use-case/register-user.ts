import { Inject, Injectable } from '@nestjs/common';
import { RegisterUserDto } from 'src/auth/application/dto/register-user.dto';
import type { UserRepository } from '@user/domain/user.repository';
import { User } from '@user/domain/user.entity';
import { HashService } from 'src/auth/application/hash.service';
import { UserRole } from '@user/domain/user-role.enum';
import { USER_REPOSITORY } from '@user/domain/user-repository.token';

@Injectable() 
export class RegisterUser {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: UserRepository,
    private readonly hashService: HashService
  ) {}

  async execute(registerUserDto: RegisterUserDto): Promise<void> {
    const user = new User();
    user.name = registerUserDto.name;
    user.surname = registerUserDto.surname;
    user.email = registerUserDto.email;
    user.password = await this.hashService.hash(registerUserDto.password);
    user.roles = registerUserDto.roles || [UserRole.USER];

    this.userRepository.save(user);
  }
}