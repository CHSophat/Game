import {
  Entity, PrimaryGeneratedColumn, Column, OneToMany,
  CreateDateColumn, UpdateDateColumn, Index,
} from "typeorm";
import { Score } from "./Score";
import { Upgrade } from "./Upgrade";
import { MatchHistory } from "./MatchHistory";
import { DailyReward } from "./DailyReward";

@Entity()
export class Player {
  @PrimaryGeneratedColumn("uuid") id!: string;

  @Index({ unique: true })
  @Column() username!: string;

  @Index({ unique: true })
  @Column() email!: string;

  @Column() passwordHash!: string;

  @Column({ default: 0 }) coins!: number;
  @Column({ default: 0 }) xp!: number;
  @Column({ default: 1 }) level!: number;

  @Column("text", { array: true, default: "{F-16}" })
  unlockedJets!: string[];

  @Column({ default: "F-16" }) selectedJet!: string;

  @OneToMany(() => Score, (s) => s.player) scores!: Score[];
  @OneToMany(() => Upgrade, (u) => u.player) upgrades!: Upgrade[];
  @OneToMany(() => MatchHistory, (m) => m.player) matches!: MatchHistory[];
  @OneToMany(() => DailyReward, (d) => d.player) dailyRewards!: DailyReward[];

  @CreateDateColumn() createdAt!: Date;
  @UpdateDateColumn() updatedAt!: Date;
}
