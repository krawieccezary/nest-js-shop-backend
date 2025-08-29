import { Controller, Get, Post, Body } from '@nestjs/common';
import { UserService } from '@user/domain/user.service';
import { RegisterUserDto } from '@user/application/dto/register-user.dto';
import { User } from '@user/domain/user.entity';
import { RegisterUser } from '@user/application/useCase/register-user/register-user';

@Controller('users')
export class UsersController {
  constructor(
    private userService: UserService,
    private registerUser: RegisterUser
  ) {}

  @Post()
  register(@Body() registerUserDto: RegisterUserDto): void {
    this.registerUser.execute(registerUserDto);
  }

  @Get() 
  getAll(): Promise<User[]> {
    return this.userService.findAll();
  }
}