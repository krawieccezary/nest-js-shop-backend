import { Module } from '@nestjs/common';
import { AuthController } from './ui/auth.controller';
import { LoginUser } from './application/use-case/login-user';
import { UserModule } from '@user/user.module';
import { HashService } from './application/hash.service';
import { RegisterUser } from './application/use-case/register-user';
import { JwtModule } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { JwtAuthGuard } from './application/jwt-auth.guard';

@Module({
  imports: [
    UserModule,
    JwtModule.registerAsync({
      useFactory: (configService: ConfigService) => ({
        secret: configService.getOrThrow('JWT_SECRET'),
        global: true,
        signOptions: { 
          expiresIn: '10s' 
        },
      }),
      inject: [ConfigService],
    }),
  ],
  controllers: [AuthController],
  providers: [LoginUser, HashService, RegisterUser, JwtAuthGuard]
})
export class AuthModule {}
