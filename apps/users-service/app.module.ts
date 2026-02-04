import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { UsersModule } from './src/user.module';
import { UserOrmEntity } from './src/infrastructure/database/user.orm-entity';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),

    TypeOrmModule.forRoot({
      type: 'postgres',
      url: process.env.DATABASE_URL,
      ssl: true,
      autoLoadEntities: true,
      synchronize: true, // apenas para estudo
    }),

    TypeOrmModule.forFeature([UserOrmEntity]),
    UsersModule,
  ],
})
export class AppModule {}
