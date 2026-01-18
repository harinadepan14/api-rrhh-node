import {createPool} from 'mysql2/promise';

export const pool = createPool({
    host:process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_DATABASE || 'recursos_humanos',
    port: Number(process.env.DB_PORT) || 3306
});

console.log("Conectando a la base de datos...");