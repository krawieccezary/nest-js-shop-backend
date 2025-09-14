import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private jwtService: JwtService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<Request>();
    
    const token = request.cookies?.access_token;
    
    if (!token) {
      console.log('token not found')
      return false;
    }
    
    try {
      const payload = await this.jwtService.verifyAsync(token);
      request['user'] = payload;
      
      console.log('payload', payload)
      return true;
    } catch (error) {
      console.log('ERROR', error)
      return false;
    }
  }
}