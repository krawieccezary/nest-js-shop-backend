import { Body, Controller, Get, Inject, Post, Req, Res, UnauthorizedException, UseGuards } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import type { Response, Request } from 'express';
import type { LoginUserDto } from "../application/dto/login-user.dto";
import { LoginUser } from "../application/use-case/login-user";
import type { RegisterUserDto } from "../application/dto/register-user.dto";
import { RegisterUser } from "../application/use-case/register-user";
import { JwtAuthGuard } from "../application/jwt-auth.guard";
import { UserReadModel } from "@user/application/read-model/user.read-model";
import type { GetUserQuery } from "@user/application/query/get-user.query";

@Controller('auth')
export class AuthController {
  constructor(
    private readonly registerUser: RegisterUser,
    private readonly loginUser: LoginUser,
    @Inject('GetUserQuery')
    private readonly getUserQuery: GetUserQuery,
    private readonly jwtService: JwtService
  ) {}

  @Post('/register')
  register(@Body() registerUserDto: RegisterUserDto): void {
    this.registerUser.execute(registerUserDto);
  }

  @Post('/login')
  async login (
    @Body() loginUserDto: LoginUserDto,
    @Res({ passthrough: true }) res: Response
  ): Promise<{ success: boolean }> {
    try {
      const { access_token, refresh_token } = await this.loginUser.execute(loginUserDto)
  
      res.cookie('access_token', access_token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 1000 * 60 * 60 * 4, // 4 hours
      })

      res.cookie('refresh_token', refresh_token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 1000 * 60 * 60 * 24 * 7 // 7 days
      })
  
      return { success: true };
    } catch (error: unknown) {
      return { success: false}
    }
  }

  @Post('/refresh')
  async refresh(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    const refreshToken = req.cookies?.refresh_token

    if (!refreshToken) {
      throw new UnauthorizedException('No refresh token')
    }

    try {
      const payload = this.jwtService.verify(refreshToken);
      
      if (payload.type !== 'refresh') {
        throw new UnauthorizedException('Invalid token type')
      }
      
      const newAccessToken = await this.jwtService.signAsync({
        sub: payload.sub,
        username: payload.username
      });
  
      res.cookie('access_token', newAccessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 1000 * 60 * 60 * 4, // 4 hours
      });
  
      return { success: true };
    } catch {
      throw new UnauthorizedException('Invalid refresh token');
    }
  }

  @Get('/me')
  @UseGuards(JwtAuthGuard) 
  async getProfile(@Req() req: Request): Promise<UserReadModel> {
    const user = (req as any).user

    if (!user) {
      throw new UnauthorizedException('Not authenticated');
    }
    
    return await this.getUserQuery.query(user.sub)
  }
}