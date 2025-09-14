import { Controller, Get, Inject } from '@nestjs/common';
import { User } from '@user/domain/user.entity';
import type { UserRepository } from '@user/domain/user.repository';
import { USER_REPOSITORY } from '@user/domain/user-repository.token';

@Controller('users')
export class UsersController {
  constructor(
    @Inject(USER_REPOSITORY)
    private userRepository: UserRepository,
  ) {}

  @Get() 
  getAll(): Promise<User[]> {
    return this.userRepository.findAll();
  }
}