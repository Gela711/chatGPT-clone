import 'dotenv/config';
import mysql from 'mysql2/promise'

const db = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
})
// console.log(
//     process.env.DB_HOST || 'localhost',
//     process.env.DB_USER,
//     process.env.DB_PASSWORD,
//     process.env.DB_NAME
// );

export default db;