import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity()
export class Mission {
  @PrimaryGeneratedColumn("uuid") id!: string;

  @Column() name!: string;
  @Column("text") description!: string;

  // "destroy_base" | "protect_ally" | "survive" | "defeat_boss"
  @Column() objective!: string;

  @Column("int", { default: 1 }) difficulty!: number;
  @Column("int", { default: 100 }) rewardCoins!: number;
  @Column("int", { default: 50 }) rewardXp!: number;
  @Column({ default: "ocean" }) mapName!: string;
}
