import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { CreateUserUseCase } from '../../application/use-cases/create-user.usecase';
import { ListUsersUseCase } from '../../application/use-cases/list-users.usecase';

@Controller()
export class UsersMessageController {
  constructor(
    private createUser: CreateUserUseCase,
    private listUsers: ListUsersUseCase,
  ) {}

  @MessagePattern('users.create')
  create(data: any) {
    return this.createUser.execute(data);
  }

  @MessagePattern('users.findAll')
  findAll() {
    return this.listUsers.execute();
  }
}
