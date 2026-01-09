import dbPool from '../lib/db.js'; //Importar la conexión con la base de datos

export const findUserByEmail = async (email) => {
    const [rows] = await dbPool.query(
        'SELECT *FROM users WHERE email = ?',
        [email]
    );
    return rows;
};

export const createUser = async ({ userId, name, email, password }) => {
    await dbPool.query(
        "INSERT INTO users (userId, name, email, password) VALUES (?, ?, ?, ?)",
        [userId, name, email, password]
    );
}