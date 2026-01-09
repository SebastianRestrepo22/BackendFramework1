import bcrypt from 'bcrypt'; //Para encriptar la contraseña
import { v4 as uuidv4 } from 'uuid'; // Generar un id unico
import { findUserByEmail, createUser } from '../models/users.models.js'; //Importamos los modelos
import jwt from 'jsonwebtoken';

//Registrar un usuario
export const registerUser = async (req, res) => {
    //Ya que express no permite acceder al cuerpo de la petición con req.body, 
    //lo que tenemos que hacer es extraer el cuerpo de la petición.
    //Hay que tener en cuenta que estos datos vienen del frontend.
    const { name, email, password } = req.body;

    try {
        //Validación
        if (!name || !email || !password) {
            return res.status(400).json({
                message: 'Todos los campos son obligatorios'
            });
        }

        //Verificar si el correo existe
        const existingUser = await findUserByEmail(email);
        if (existingUser.length > 0) {
            return res.status(409).json({
                message: 'El usuario ya existe'
            });
        }

        // Generar UUID
        const userId = uuidv4();

        //Hashear la constraseña
        const hashedPassword = await bcrypt.hash(password, 10);

        //Insertar el usuario en la base de datos
        await createUser({
            userId,
            name,
            email,
            password: hashedPassword
        });

        res.status(201).json({ message: "Usuario registrado correctamente." })
    } catch (error) {
        res.status(500).json({ error: "Ocurrio un error al registrar el usuario." })
    }
}

//Constante para loguear al usuario
export const loginUser = async (req, res) => {
    //extraer el cuerpo de la petición.
    const { email, password } = req.body;

    try {
        //Validación
        if (!email || !password) {
            return res.status(400).json({
                message: 'Todos los campos son obligatorios'
            });
        }

        //Verificar si el usuario existe
        const existingUser = await findUserByEmail(email);
        if (existingUser.length === 0) {
            return res.status(409).json({
                message: 'El usuario no existe'
            });
        }

        const user = existingUser[0];

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Credenciales inválidas.' });
        };

        const token = jwt.sign(
            {
                userId: user.userId,
                name: user.name,
                email: user.email,
            },
            process.env.JWT_KEY,
            { expiresIn: '1h' }
        );

        res.status(200).json({ token });
    } catch (error) {
        console.error('Error en el /login', error);
        res.status(500).json({ message: 'Error interno en el servidor.' })
    }
} 