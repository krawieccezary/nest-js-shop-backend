import { Module } from '@nestjs/common';
import { ProductModule } from '@product/product.module';
import { UserModule } from '@user/user.module';
import { AppConfigModule } from './config/config.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    AppConfigModule,
    ProductModule, 
    UserModule, 
    AuthModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
