import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserService } from '@user/domain/user.service';
import { RegisterUser } from '@user/application/useCase/register-user/register-user';
import { HashService } from '@user/domain/hash.service';
import { UsersController } from '@user/ui/user.controller';
import { User } from '@user/domain/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  controllers: [UsersController],
  providers: [UserService, RegisterUser, HashService]
})
export class UserModule {}

