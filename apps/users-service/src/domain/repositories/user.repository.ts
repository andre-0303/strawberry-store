import { User } from "../entities/user.entity";

export abstract class UserRepository {
    abstract create(user: User): Promise<void>;
    abstract findAll(): Promise<User[]>;
}