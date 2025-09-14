import { Inject, Injectable, NotFoundException } from "@nestjs/common";
import { GetUserQuery as GetUserQueryInterface } from "@user/application/query/get-user.query";
import { UserReadModel } from "@user/application/read-model/user.read-model";
import { USER_REPOSITORY } from "@user/domain/user-repository.token";
import type { UserRepository } from "@user/domain/user.repository";

@Injectable()
export class GetUserQuery implements GetUserQueryInterface {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: UserRepository
  ) {}

  async query(id: string): Promise<UserReadModel> {
    const user = await this.userRepository.findById(id)

    if (!user) {
      throw new NotFoundException('User not found')
    }

    return UserReadModel.fromEntity(user)
  }
}