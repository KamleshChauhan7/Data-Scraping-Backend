import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';
dotenv.config();

const isProduction = process.env.NODE_ENV === 'production';

export const centralDB = new Sequelize(
    process.env.CENTRAL_DB_URI,
    {
        dialect: 'postgres',
        dialectOptions: isProduction
            ? { ssl: { require: true, rejectUnauthorized: false } }
            : {},
        logging: false,
    }
);