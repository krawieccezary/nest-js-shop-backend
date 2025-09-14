import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '@user/domain/user.entity';
import type { UserRepository } from '@user/domain/user.repository';

@Injectable() 
export class UserTypeOrmRepository implements UserRepository {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>
  ) {}

  save(user: User): void {
    this.userRepository.save(user);
  }

  findAll(): Promise<User[]> {
    return this.userRepository.find();
  }

  async findById(id: string): Promise<User | null> {
    return this.userRepository.findOneBy({id});
  }

  async removeById(id: number): Promise<void> {
    await this.userRepository.delete(id);
  }


  async findByEmail(email: string): Promise<User | null> {
    return this.userRepository.findOneBy({email});
  }
}