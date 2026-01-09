import { v4 as uuidv4 } from 'uuid';
import { createCategories, findNameCategory, findAllCategories, findById, updateCategories, deleteCategories, findDuplicateName } from '../models/category.models.js';
import { buscarCategoriaAsociada } from '../models/books.model.js';

//Registrar categorias
export const createCategory = async (req, res) => {
    //Extraemos el cuerpo de la petición que viene del frontend
    const { name } = req.body;

    try {
        //Validación
        if (!name || name.trim() === '') {
            return res.status(400).json({
                message: 'Los campos son obligatorios'
            })
        }

        //Verificar si el nombre existe
        const existingName = await findNameCategory(name);
        if (existingName.length > 0) {
            return res.status(409).json({
                message: 'El nombre ya existe.'
            })
        }

        //Generamos el uuid
        const categoryId = uuidv4();

        //Insertar la categoria en la base de datos
        await createCategories({
            categoryId,
            name
        });

        res.status(201).json({ message: 'Categoría registrada exitosamente.' })
    } catch (error) {
        res.status(500).json({ error: "Ocurrio un error al registrar la categoría." })
    }
}

export const getCategories = async (req, res) => {
    try {
        const categories = await findAllCategories();
        //NOTA: Utilizamos length cuando es un array o sea cuando devuelve datos del negocio con un SELECT
        if (categories.length === 0) {
            return res.status(409).json({
                message: 'No hay categorias.'
            });
        }
        res.status(200).json(categories);
    } catch (error) {
        console.error('Error al obtener las categorias, ', error);
        res.status(500).json({ message: 'Error al obtener las categorias.' })
    }
};

export const getCategoryId = async (req, res) => {
    //Extraemos el cuerpo de la petición
    const { categoryId } = req.params; //Se pone params en vez de body ya que pasaremos el id por el get

    try {
        const category = await findById(categoryId);
        if (category.length === 0) {
            return res.status(409).json({
                message: 'No se encontro la categoria.'
            })
        }
        res.status(200).json(category)
    } catch (error) {
        console.error('Error al obtener la categoria, ', error);
        res.status(500).json({ message: 'Error al obtener la categoria.' })
    }
}

export const UpdateCategory = async (req, res) => {
    const { categoryId } = req.params; // Extraer el cuerpo de la petición de params
    const { name } = req.body;
    try {
        //Validación
        if (!name || name.trim() === '') {
            return res.status(400).json({
                message: 'Los campos son obligatorios'
            })
        }

        //Verificar si el nombre existe
        const duplicates = await findDuplicateName(name, categoryId);

        if (duplicates.length > 0) {
            return res.status(409).json({
                message: 'El nombre ya existe.'
            });
        }

        //Actualizar la categoría
        const category = await updateCategories({ categoryId, name });
        if (!category) {
            return res.status(409).json({
                message: 'No se puede actualizar la categoria.'
            });
        };

        res.status(200).json({
            message: 'Categoría actualizada correctamente',
            category: { categoryId, name }
        });
    } catch (error) {
        console.error('Error al actualizar la categoría:', error);
        res.status(500).json({ message: 'Error interno del servidor' });
    }
}

export const deleteCategory = async (req, res) => {
    const { categoryId } = req.params;

    try {
        const findCategoryDelete = await findById(categoryId);
        if (findCategoryDelete.length === 0) {
            res.status(409).json({
                message: 'No se encontro la categoría.'
            })
            return;
        };

        //Verificar si la categoría esta asociada a un libro
        const categoriaAsociada = await buscarCategoriaAsociada(categoryId);
        if (categoriaAsociada.length > 0) {
            return res.status(400).json({
                message: 'No se puede eliminar la categoría por que tiene un libro asociado.'
            });
        }

        await deleteCategories(categoryId);

        res.status(200).json({
            message: 'Categoría eliminada exitosamente.'
        })
    } catch (error) {
        console.error('Error al eliminar la categoría ', error);
        res.status(500).json({ message: 'Error interno en el servidor.' })
    }
}