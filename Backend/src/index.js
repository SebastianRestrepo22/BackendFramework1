import express from 'express';
import dotenv from 'dotenv';
import dbPool from './lib/db.js';
import { verifyToken } from './middleware/verifyToken.js'; 
import cors from 'cors';

//Importar las rutas
import usersRoutes from './routes/users.routes.js';
import categoryRoutes from './routes/category.routes.js';
import bookRoutes from './routes/books.routes.js';

//crear la app para ejecutar express
const app = express();

// Permitir todas las conexiones (solo para desarrollo)
app.use(cors());

// Si quieres solo permitir tu frontend:
app.use(cors({
    origin: 'http://localhost:5173'
}));

//Para cargar variable de entorno desde un archivo .env
dotenv.config();

// Habilita JSON en las peticiones y define el prefijo /api/users
app.use(express.json());
app.use('/api/users', usersRoutes);
app.use('/api/category', verifyToken, categoryRoutes);
app.use('/api/book', verifyToken, bookRoutes);

//Inicializar el servidor
const startServer = async () => {
    try {
        const port = process.env.PORT || 3000;
        app.listen(port, () => {
            console.log(`Serer is running on port ${port}`)
        });
    } catch (error) {
        console.error('Error en al iniciar el servidor', err);
        process.exit(1); //Detiene la ejecución del programa
    }
}

startServer();

async function initDB() {
    try {
        // Test de conexión
        await dbPool.query("SELECT 1");
        console.log("Conexión a DB OK");

        //Crear la tabla users
        await dbPool.query(`
        CREATE TABLE IF NOT EXISTS users (
            userId CHAR(36) PRIMARY KEY,
            name VARCHAR(50) NOT NULL,
            email VARCHAR(100) NOT NULL UNIQUE,
            password VARCHAR(255) NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )`);
        console.log("Tabla users creada exitosamente o ya existente");

        //Crear la tabla category
        await dbPool.query(`
            CREATE TABLE IF NOT EXISTS category (
                categoryId CHAR(36) PRIMARY KEY,
                name VARCHAR(20) NOT NULL UNIQUE,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `)
        console.log("Tabla category creada exitosamente o ya existente");

        //Crear tabla books
        await dbPool.query(`
            CREATE TABLE IF NOT EXISTS books (
                booksId CHAR(36) PRIMARY KEY,
                name VARCHAR(50) NOT NULL UNIQUE,
                author VARCHAR(50) NOT NULL,
                categoryId CHAR(36),
                FOREIGN KEY (categoryId) REFERENCES category(categoryId),
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `)
        console.log("Tabla books creada exitosamente o ya existente");
    } catch (error) {
        console.log("Error inicializando la DB:", error)
    }   
}

initDB()