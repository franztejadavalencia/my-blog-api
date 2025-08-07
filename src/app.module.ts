import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { UsersModule } from './users/users.module';
import { Users2Module } from './users2/users2.module';
import { Users3Module } from './users3/users3.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    UsersModule,
    Users2Module,
    Users3Module,
  ],
})
export class AppModule {}
