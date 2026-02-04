
import { Injectable } from "@nestjs/common";
import { UserRepository } from "src/domain/repositories/user.repository";
import { User } from "src/domain/entities/user.entity";

@Injectable()
export class CreateUserUseCase {
    constructor (private repo: UserRepository) {}

    async execute(input: {name: string; email: string}) {
        const user = User.create(input);
        await this.repo.create(user);
        return user;
    }
}