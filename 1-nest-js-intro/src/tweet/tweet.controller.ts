import { Controller, Get } from '@nestjs/common';
import { TweetService } from './tweet.service.js';
import { Param ,ParseIntPipe} from '@nestjs/common';


//http://localhost:3000/tweet
@Controller('tweet')
export class TweetController {

    constructor(private tweetService: TweetService) {
}
//http://localhost:3000/tweet/101
@Get(':userId')
public GetTweets(@Param('userId', ParseIntPipe) userId: number){
    return this.tweetService.getTweet(userId);

}
}