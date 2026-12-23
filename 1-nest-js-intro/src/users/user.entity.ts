import { profile } from 'console';
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, DeleteDateColumn, OneToOne, JoinColumn, OneToMany } from 'typeorm';
import { Profile } from '../profile/profile.entity.js';
import { Tweet } from '../tweet/tweet.entity.js';


@Entity()
export class User {


    @PrimaryGeneratedColumn()
    id: number;

    @Column({           
        type: 'varchar',
        nullable: false,
        length: 24,
        unique: true
    })
    username: string;

    

    @Column({           
        type: 'varchar',
        nullable: false,
        length: 100,
        unique: true
    })
    email: string;

    @Column({
        type: 'varchar',
        nullable: false,
        length: 100
    })
    password: string;

    @OneToOne(() => Profile, (profile)=>profile.user,{
        cascade :['insert'],
        
    }
    )    
    profile?: Profile;

    @OneToMany(()=> Tweet,(tweet)=>tweet.user)
    tweets: Tweet[]


    @CreateDateColumn()
    createdAt?: Date;

    @UpdateDateColumn()
    updatedAt?: Date;

    @DeleteDateColumn()
    deletedAt?: Date;


}