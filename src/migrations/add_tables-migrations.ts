import { MigrationInterface, QueryRunner } from "typeorm";

export class AddTablesMigrations1759681255936 implements MigrationInterface {
    name = 'Migrations1759681255936'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."user_activitystatus_enum" AS ENUM('active', 'inactive')`);
        await queryRunner.query(`CREATE TYPE "public"."user_role_enum" AS ENUM('admin', 'user')`);
        await queryRunner.query(`CREATE TABLE "user" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "firstName" character varying NOT NULL, "lastName" character varying NOT NULL, "patronymic" character varying NOT NULL, "date_of_birth" date NOT NULL, "email" character varying NOT NULL, "activityStatus" "public"."user_activitystatus_enum" NOT NULL DEFAULT 'active', "role" "public"."user_role_enum" NOT NULL DEFAULT 'user', "hashedPassword" character varying NOT NULL, CONSTRAINT "UQ_e12875dfb3b1d92d7d7c5377e22" UNIQUE ("email"), CONSTRAINT "PK_cace4a159ff9f2512dd42373760" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "user"`);
        await queryRunner.query(`DROP TYPE "public"."user_role_enum"`);
        await queryRunner.query(`DROP TYPE "public"."user_activitystatus_enum"`);
    }

}
