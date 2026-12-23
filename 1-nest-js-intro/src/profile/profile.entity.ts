import { Column, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn, type Relation } from 'typeorm'; 
import { User } from '../users/user.entity.js';

@Entity()
export class Profile {
    @PrimaryGeneratedColumn()
        id: number;

    @Column({
        type: 'varchar',
        nullable: true,
        length: 100
    })
    firstname: string;

    @Column({
        type: 'varchar',
        nullable: true,
        length: 100
    })
    lastname: string;

    @Column({
        type: 'varchar',
        nullable: true,
        length: 10
    })
    gender: string;

    @Column({
        type: 'timestamp',
        nullable: true
    })
    dateofBirth: Date;

  

    @Column({
        type: 'text',
        nullable: true
    })
    bio: string;

    @Column({
        type: 'text',
        nullable: true
    })
    profileImage: string;

    @OneToOne(() => User, (user) => user.profile,{onDelete:'CASCADE'})
    @JoinColumn()
    user: Relation<User>;

}