import {
  Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn,
} from "typeorm";
import { Player } from "./Player";

@Entity()
export class MatchHistory {
  @PrimaryGeneratedColumn("uuid") id!: string;

  @ManyToOne(() => Player, (p) => p.matches, { onDelete: "CASCADE" })
  player!: Player;

  @Column() mode!: string; // mission | survival | pvp | team
  @Column({ default: false }) victory!: boolean;
  @Column("int", { default: 0 }) kills!: number;
  @Column("int", { default: 0 }) deaths!: number;
  @Column("int", { default: 0 }) score!: number;
  @Column("int", { default: 0 }) durationSeconds!: number;

  @CreateDateColumn() createdAt!: Date;
}
