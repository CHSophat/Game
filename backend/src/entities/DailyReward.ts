import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, Index } from "typeorm";
import { Player } from "./Player";

@Entity()
export class DailyReward {
  @PrimaryGeneratedColumn("uuid") id!: string;

  @ManyToOne(() => Player, (p) => p.dailyRewards, { onDelete: "CASCADE" })
  player!: Player;

  @Index()
  @Column({ type: "date" }) claimDate!: string; // YYYY-MM-DD

  @Column("int") coins!: number;
  @Column("int") xp!: number;
  @Column("int", { default: 1 }) streakDay!: number;
}
