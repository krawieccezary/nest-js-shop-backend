import { UserReadModel } from "../read-model/user.read-model";

export interface GetUserQuery {
  query(id: string): Promise<UserReadModel>
}