import { Injectable } from '@nestjs/common';

@Injectable()
export class TweetService {
    tweets:{text:string, userId:number, date:Date}[] = [
        {text:'Hello World', userId:1, date:new Date(2023, 1, 1)},
        {text:'Hello NestJS', userId:1, date:new Date(2023, 1, 2)},
        {text:'Hello TypeScript', userId:2, date:new Date(2023, 1, 3)},
        {text:'Hello JavaScript', userId:3, date:new Date(2023, 1, 4)},
    ];

    getTweet(userId:number){
        return this.tweets.filter(tweet => tweet.userId === userId);

}

    

}
