import { UserRole } from "@user/domain/user-role.enum";
import { User } from "@user/domain/user.entity";

export class UserReadModel {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly surname: string,
    public readonly email: string,
    public readonly roles: Array<UserRole>,
    public readonly active: boolean
  ) {}

  static fromEntity(user: User): UserReadModel {
    return new UserReadModel(
      user.id,
      user.name,
      user.surname,
      user.email,
      user.roles,
      user.active
    )
  }
}