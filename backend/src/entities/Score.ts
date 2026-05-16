import {
  Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, Index,
} from "typeorm";
import { Player } from "./Player";

@Entity()
export class Score {
  @PrimaryGeneratedColumn("uuid") id!: string;

  @ManyToOne(() => Player, (p) => p.scores, { onDelete: "CASCADE" })
  player!: Player;

  @Index()
  @Column("int") points!: number;

  @Column({ default: "survival" }) mode!: string;
  @Column({ default: 0 }) kills!: number;
  @Column({ default: 0 }) survivedSeconds!: number;

  @CreateDateColumn() createdAt!: Date;
}
