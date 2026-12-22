import { Module } from '@nestjs/common';
import { ProfileController } from './profile.controller.js';
import { ProfileService } from './profile.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Profile } from './profile.entity.js';

@Module({
  controllers: [ProfileController],
  providers: [ProfileService],
  imports: [TypeOrmModule.forFeature([Profile])]
})
export class ProfileModule {}
