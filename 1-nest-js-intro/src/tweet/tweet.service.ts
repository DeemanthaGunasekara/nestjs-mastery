import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service.js';
import { Repository } from 'typeorm';
import { Tweet } from './tweet.entity.js';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateTweetDto } from './dtos/create-tweet.dto.js';

@Injectable()
export class TweetService {
  constructor(
    private readonly usersService: UsersService,
    @InjectRepository(Tweet)
    private readonly tweetRepository: Repository<Tweet>,
  ) {}

  getTweet(userId: number) {}

  public async CreateTweet(createTweetDto: CreateTweetDto) {
  const user = await this.usersService.FindUserById(createTweetDto.userId);
  if (!user) {
    return 'User not found';
  }

  const tweet = this.tweetRepository.create({ ...createTweetDto, user });
  return await this.tweetRepository.save(tweet);
}
}
