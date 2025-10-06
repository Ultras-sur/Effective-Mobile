import { Repository } from "typeorm";
import { User } from "../entity/user.entity";
import { CreateUserDTO } from "./dto/createUserDTO";

export class UserService {
    constructor(private readonly userRepository: Repository<User>) { }

    async findAll(): Promise<User[]> {
        const users = await this.userRepository.find();
        return users;
    }

    async findOne(id: string): Promise<User | null> {
        const user = await this.userRepository.findOne({ where: { id } });
        return user;
    }

    async findOneByEmail(email: string): Promise<User | null> {
        const user = await this.userRepository.findOne({ where: { email: email.toLowerCase() } });
        return user;
    }

    async createUser(newUser: CreateUserDTO): Promise<User> {
        const user = this.userRepository.create(newUser);
        await this.userRepository.save(user);
        return user;
    }

    async updateUser(id: string, data: Partial<User>): Promise<User> {
        const user = await this.userRepository.findOne({ where: { id } });
        if (user) {
            this.userRepository.merge(user, data);
            await this.userRepository.save(user);
            return user;
        } else {
            throw new Error('User is not found')
        }
    }

    async delete(id: string) {
        const user = await this.userRepository.findOne({ where: { id } });
        if (user) {
            await this.userRepository.remove(user);
            return { message: "User Deleted successfully" };
        } else {
            throw new Error('User is not found')
        }
    }
}