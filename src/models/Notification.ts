import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from './User';
@Entity()
export class Notification {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, user => user.id)
  user: User;

  @Column('text')
  message: string;

  @Column('boolean', { default: false })
  read: boolean;

  @Column('timestamp')
  createdAt: Date;
}