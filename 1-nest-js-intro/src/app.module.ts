import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { UsersModule } from './users/users.module.js';
import { TweetModule } from './tweet/tweet.module.js';
import { AuthModule } from './auth/auth.module.js';
import {TypeOrmModule} from '@nestjs/typeorm';
import { User } from './users/user.entity.js';
import { ProfileModule } from './profile/profile.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [ 
    // Distributed tracing, auto-correlated logs, request/job metrics, error
    // telemetry, alarms, and more — out of the box. Sign up at https://observe.nestjs.com,
    // then run `npx @nestjs/observe link` to write your key pair into .env.
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
      appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
      serviceId: '1-nest-js-intro',
    }),
    UsersModule,TweetModule, AuthModule,TypeOrmModule.forRootAsync({
      imports: [],
      inject: [],
      useFactory: () => ({
        type: 'postgres',
        //entities: [User],
        autoLoadEntities:true,
        synchronize: true,
        host: 'localhost',
        port: 5432,
        username: 'postgres',
        password: '1234',
        database: 'nestjs'
    })}), ProfileModule
  ],

  
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
