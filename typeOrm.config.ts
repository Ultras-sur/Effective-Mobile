import { DataSource } from 'typeorm';
import { config } from 'dotenv';
import { User } from './src/entity/user.entity';
import { AddUsersMigrations1759579328806 } from './src/migrations/add_users-migrations';
import { AddTablesMigrations1759681255936 } from './src/migrations/add_tables-migrations';


config();

export default new DataSource({
  type: 'postgres',
    host: process.env.POSTGRES_HOST,
      port: Number(process.env.POSTGRES_PORT),
        username: process.env.POSTGRES_USERNAME,
          password: process.env.POSTGRES_PASSWORD,
            database: process.env.POSTGRES_DB,
              entities: [User],
                migrations: [AddTablesMigrations1759681255936]
                });