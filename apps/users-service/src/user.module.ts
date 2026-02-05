import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserOrmEntity } from './infrastructure/database/user.orm-entity';
import { UserResolver } from './infrastructure/graphql/user.resolver';
import { UsersMessageController } from './infrastructure/message/users-message.controller';
import { CreateUserUseCase } from './application/use-cases/create-user.usecase';
import { ListUsersUseCase } from './application/use-cases/list-users.usecase';
import { UserRepository } from './domain/repositories/user.repository';
import { TypeOrmUserRepository } from './infrastructure/database/typeorm-user.repository';

@Module({
  imports: [TypeOrmModule.forFeature([UserOrmEntity])],
  controllers: [UsersMessageController],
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
