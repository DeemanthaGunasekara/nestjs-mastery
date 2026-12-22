import { profile } from 'console';
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, DeleteDateColumn, OneToOne, JoinColumn } from 'typeorm';
import { Profile } from '../profile/profile.entity.js';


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
    @JoinColumn()
    profile?: Profile;


    @CreateDateColumn()
    createdAt?: Date;

    @UpdateDateColumn()
    updatedAt?: Date;

    @DeleteDateColumn()
    deletedAt?: Date;


}