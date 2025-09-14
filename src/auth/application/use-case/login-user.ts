import { Inject, Injectable } from "@nestjs/common";
import type { LoginUserDto } from "../dto/login-user.dto";
import type { UserRepository } from "@user/domain/user.repository";
import { USER_REPOSITORY } from "@user/domain/user-repository.token";
import { HashService } from "../hash.service";
import { JwtService } from "@nestjs/jwt";

@Injectable()
export class LoginUser {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: UserRepository,
    private readonly hashService: HashService,
    private readonly jwtService: JwtService
  ) {}

  async execute(loginUserDto: LoginUserDto): Promise<{ access_token: string, refresh_token: string }> {
    const user = await this.userRepository.findByEmail(loginUserDto.email)

    if (!user) {
      throw new Error('User not found')
    }
    
    const isPasswordCorrect = await this.hashService.compare(loginUserDto.password, user.password)

    if (!isPasswordCorrect) {
      throw new Error('Password is incorrect')
    }

    const accessToken = await this.jwtService.signAsync({
      sub: user.id, 
      username: user.email
    })

    const refreshToken = await this.jwtService.signAsync({ 
      sub: user.id, 
      type: 'refresh' 
    }, { expiresIn: '7d' })

    return {
      access_token: accessToken,
      refresh_token: refreshToken
    }
  }
}