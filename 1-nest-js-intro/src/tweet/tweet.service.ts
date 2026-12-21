import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service.js';

@Injectable()
export class TweetService {
    constructor(private readonly usersService: UsersService) {}


    

    getTweet(userId: number) {
        
}

    

}
