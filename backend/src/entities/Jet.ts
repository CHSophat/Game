import { Entity, PrimaryGeneratedColumn, Column, Index } from "typeorm";

@Entity()
export class Jet {
  @PrimaryGeneratedColumn("uuid") id!: string;

  @Index({ unique: true })
  @Column() name!: string;

  @Column("int") speed!: number;
  @Column("int") armor!: number;
  @Column("int") damage!: number;
  @Column("int") missileCapacity!: number;

  @Column("int", { default: 0 }) unlockCost!: number;
  @Column({ default: "" }) modelPath!: string;
  @Column({ default: "" }) description!: string;
}
