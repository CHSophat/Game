import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, Unique } from "typeorm";
import { Player } from "./Player";

@Entity()
@Unique(["player", "jetName", "type"])
export class Upgrade {
  @PrimaryGeneratedColumn("uuid") id!: string;

  @ManyToOne(() => Player, (p) => p.upgrades, { onDelete: "CASCADE" })
  player!: Player;

  @Column() jetName!: string;

  // "engine" | "armor" | "missile" | "fuel" | "radar"
  @Column() type!: string;

  @Column("int", { default: 1 }) level!: number;
}
