// users.module.ts
import { Module } from '@nestjs/common';
import { UserResolver } from './infrastructure/graphql/user.resolver';
import { CreateUserUseCase } from './application/use-cases/create-user.usecase';
import { ListUsersUseCase } from './application/use-cases/list-users.usecase';
import { UserRepository } from './domain/repositories/user.repository';
import { TypeOrmUserRepository } from './infrastructure/database/typeorm-user.repository';

@Module({
  providers: [
    UserResolver,
    CreateUserUseCase,
    ListUsersUseCase,
    {
      provide: UserRepository,
      useClass: TypeOrmUserRepository,
    },
  ],
})
export class UsersModule {}
