import { AppDataSource } from "../data-source";
import { User } from "../entity/user.entity";
import { UserService } from "../service/userService";

export const userRepository = new UserService(
  AppDataSource.getRepository(User)
);