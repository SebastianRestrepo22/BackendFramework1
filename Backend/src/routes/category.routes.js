import express from 'express';
import { createCategory, getCategories, getCategoryId, UpdateCategory, deleteCategory } from '../controller/categories.controller.js';

const router = express.Router();

router.post('/createCategory', createCategory); //Crear
router.get('/getCategories', getCategories); //Traer toda la información
router.get('/getCategoryId/:categoryId', getCategoryId); // Traer una sola categoría
router.put('/updateCategory/:categoryId', UpdateCategory); // Actualizar las categorías
router.delete('/deleteCategory/:categoryId', deleteCategory); //Eliminar las categorías

export default router;