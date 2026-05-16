-- Active: 1778814653928@@localhost@5432
-- Postgres init script. TypeORM will sync/migrate schema, this just preps extensions.
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
