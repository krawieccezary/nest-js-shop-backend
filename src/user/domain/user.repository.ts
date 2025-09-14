import { User } from "@user/domain/user.entity";

export interface UserRepository {
  save(user: User): void

  findAll(): Promise<User[]>

  findById(id: string): Promise<User | null>

  removeById(id: number): Promise<void>

  findByEmail(email: string): Promise<User | null>
}