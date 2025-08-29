import { Injectable } from '@nestjs/common';
import { RegisterUserDto } from '@user/application/dto/register-user.dto';
import { UserService } from '@user/domain/user.service';
import { User } from '@user/domain/user.entity';
import { HashService } from '@user/domain/hash.service';

@Injectable() 
export class RegisterUser {
  constructor(
    private readonly userService: UserService,
    private readonly hashService: HashService
  ) {}

  async execute(registerUserDto: RegisterUserDto): Promise<void> {
    const user = new User();
    user.name = registerUserDto.name;
    user.surname = registerUserDto.surname;
    user.email = registerUserDto.email;
    user.password = await this.hashService.hash(registerUserDto.password);
    user.roles = registerUserDto.roles;

    this.userService.save(user);
  }
}