import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserTypeOrmRepository } from '@user/infrastructure/user.type-orm.repository';
import { UsersController } from '@user/ui/user.controller';
import { User } from '@user/domain/user.entity';
import { USER_REPOSITORY } from './domain/user-repository.token';
import { GetUserQuery } from './infrastructure/query/get-user.query.impl';

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  controllers: [UsersController],
  providers: [
    {
      provide: USER_REPOSITORY,
      useClass: UserTypeOrmRepository
    }, 
    {
      provide: 'GetUserQuery',
      useClass: GetUserQuery
    }, 
  ],
  exports: [USER_REPOSITORY, 'GetUserQuery']
})
export class UserModule {}

