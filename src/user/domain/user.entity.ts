import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';
import { UserRole } from '@user/domain/user-role.enum';

@Entity()
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column()
  surname: string;

  @Column()
  email: string;

  @Column()
  password: string;

  @Column('simple-array')
  roles: Array<UserRole>;
  
  @Column({ default: false })
  active: boolean;

  @Column({ nullable: true })
  token: string;

  @Column({ nullable: true })
  tokenExpiresAt: Date;
}