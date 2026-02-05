import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import { User } from './user.type';
import { Product } from './product.type';
import { Order } from './order.type';

@Resolver()
export class GatewayResolver {
  constructor(
    @Inject('USERS_SERVICE') private usersClient: ClientProxy,
    @Inject('CATALOG_SERVICE') private catalogClient: ClientProxy,
    @Inject('ORDERS_SERVICE') private ordersClient: ClientProxy,
  ) {}

  // USERS
  @Query(() => [User])
  async users() {
    return firstValueFrom(this.usersClient.send('users.findAll', {}));
  }

  @Mutation(() => User)
  async createUser(
    @Args('name') name: string,
    @Args('email') email: string,
  ) {
    return firstValueFrom(
      this.usersClient.send('users.create', { name, email }),
    );
  }

  // PRODUCTS
  @Query(() => [Product])
  async products() {
    return firstValueFrom(this.catalogClient.send('products.findAll', {}));
  }

  @Mutation(() => Product)
  async createProduct(
    @Args('name') name: string,
    @Args('price') price: number,
    @Args('stock') stock: number,
  ) {
    return firstValueFrom(
      this.catalogClient.send('products.create', { name, price, stock }),
    );
  }

  // ORDERS
  @Mutation(() => Order)
  async createOrder(
    @Args('userId') userId: string,
    @Args({ name: 'items', type: () => String }) items: string,
  ) {
    return firstValueFrom(
      this.ordersClient.send('orders.create', { userId, items }),
    );
  }

  @Mutation(() => Order)
  async confirmOrder(@Args('orderId') orderId: string) {
    return firstValueFrom(
      this.ordersClient.send('orders.confirm', { orderId }),
    );
  }

  @Query(() => [Order])
  async ordersByUser(@Args('userId') userId: string) {
    return firstValueFrom(
      this.ordersClient.send('orders.byUser', { userId }),
    );
  }
}
