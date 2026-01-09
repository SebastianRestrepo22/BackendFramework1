import mysql from 'mysql2/promise'
import 'dotenv/config'

//Crear el pool para la conexión
const dbPool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    connectTimeout: 10000,
    waitForConnections: true,
    connectionLimit: 5, //Nivel de conexiones
    queueLimit: 0
});

export default dbPool;