// application/use-cases/list-users.usecase.ts
import { Injectable } from '@nestjs/common';
import { UserRepository } from '../../domain/repositories/user.repository';

@Injectable()
export class ListUsersUseCase {
  constructor(private repo: UserRepository) {}

  async execute() {
    return this.repo.findAll();
  }
}
