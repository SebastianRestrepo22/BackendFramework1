import express from 'express';
import { createBook, getBooks, getBookId, UpdateBook, deleteBook } from '../controller/books.controller.js';

const router = express.Router();

router.post('/createBook', createBook); //Crear
router.get('/getBooks', getBooks); //Traer toda la información
router.get('/getBookId/:booksId', getBookId); // Traer un solo libro
router.put('/updateBook/:booksId', UpdateBook); // Actualizar los libros
router.delete('/deleteBook/:booksId', deleteBook); //Eliminar los libros

export default router;