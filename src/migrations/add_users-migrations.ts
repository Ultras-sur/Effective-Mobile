import { MigrationInterface, QueryRunner } from "typeorm";
import { hash } from "bcrypt";
import { UserRole } from "../entity/user.entity";

export class AddUsersMigrations1759579328806 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`INSERT INTO "user" ("firstName", "lastName", patronymic, date_of_birth, email, role, "hashedPassword") values
        ('admin', 'admin', 'admin', '01/01/2001', 'admin@admin.com', \'${UserRole.ADMIN}', \'${await hash('123', 10)}'),
        ('bob', 'bob', 'bob', '02/02/2002', 'bob@localhost.com', \'${UserRole.USER}', \'${await hash('1234', 10)}')
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }
}
