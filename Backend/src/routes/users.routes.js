import express from 'express';
import {registerUser, loginUser} from "../controller/users.controller.js"

const router = express.Router();

//Ruta del registro del usuario.
router.post('/register', registerUser);
//Ruta del logueo del usuario en el aplicativo
router.post('/login', loginUser);

export default router;