import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryColumn, PrimaryGeneratedColumn, UpdateDateColumn ,type Relation} from "typeorm";
import { User } from "../users/user.entity.js";


@Entity()
export class Tweet{
    @PrimaryGeneratedColumn()
    id : number;

    @Column({
        type:'text',
        nullable: false
    })
    text: string;

    @Column({
        type:'text',
        nullable: true
    })
    image: string;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;

    @ManyToOne(()=> User,(user)=>user.tweets)
    user: Relation<User>;


}