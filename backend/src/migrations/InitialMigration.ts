import { MigrationInterface, QueryRunner } from "typeorm";

// Schema is managed by `synchronize: true` in dev. In production, generate a real
// migration with:  npm run migration:generate -- src/migrations/Init
// This file is a stub so the migrations folder is wired in correctly.
export class InitialMigration1700000000000 implements MigrationInterface {
  public async up(_q: QueryRunner): Promise<void> {}
  public async down(_q: QueryRunner): Promise<void> {}
}
