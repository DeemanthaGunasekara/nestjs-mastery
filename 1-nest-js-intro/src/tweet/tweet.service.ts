import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service.js';

@Injectable()
export class TweetService {
    constructor(private readonly usersService: UsersService) {}


    tweets:{text:string, userId:number, date:Date}[] = [
        {text:'Hello World', userId:1, date:new Date(2023, 1, 1)},
        {text:'Hello NestJS', userId:1, date:new Date(2023, 1, 2)},
        {text:'Hello TypeScript', userId:2, date:new Date(2023, 1, 3)},
        {text:'Hello JavaScript', userId:3, date:new Date(2023, 1, 4)},
    ];

    getTweet(userId:number){
        const user = this.usersService.getUserById(userId);
        const tweets = this.tweets.filter(tweet => tweet.userId === userId);
        const response = tweets.map(tweet => {
            return {
                text: tweet.text,
                date: tweet.date,
                name: user?.name
            }
        }
        
    )
    return response;

}

    

}
