// infrastructure/graphql/user.resolver.ts
import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { CreateUserUseCase } from '../../application/use-cases/create-user.usecase';
import { ListUsersUseCase } from '../../application/use-cases/list-users.usecase';

@Resolver('User')
export class UserResolver {
  constructor(
    private createUser: CreateUserUseCase,
    private listUsers: ListUsersUseCase,
  ) {}

  @Query(() => [String])
  async users() {
    return this.listUsers.execute();
  }

  @Mutation(() => String)
  async createUserMutation(
    @Args('name') name: string,
    @Args('email') email: string,
  ) {
    return this.createUser.execute({ name, email });
  }
}
