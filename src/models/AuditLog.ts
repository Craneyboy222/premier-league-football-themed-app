import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from './User';
@Entity()
export class AuditLog {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, user => user.auditLogs)
  user: User;

  @Column('text')
  action: string;

  @Column('timestamp')
  timestamp: Date;
}