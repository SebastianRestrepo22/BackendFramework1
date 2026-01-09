import { v4 as uuidv4 } from "uuid";
import { findById } from "../models/category.models.js";
import { createBookModel, deleteBookId, findAllBooks, findBookById, findDuplicateName, findNameBook, updateBooks } from "../models/books.model.js";

//Registrar un libro
export const createBook = async (req, res) => {
    //Extraemos el cuerpo de la petición
    const { name, author, categoryId } = req.body;

    try {
        //Validación
        if (!name, !author, !categoryId || name.trim() === '', author.trim() === '', categoryId.trim() === '') {
            return res.status(400).json({
                message: 'Los campos son obligatorios'
            })
        }

        //Verificar si el nombre existe
        const existingName = await findNameBook(name);
        if (existingName.length > 0) {
            return res.status(409).json({
                message: 'El nombre ya existe.'
            })
        }

        //Buscar la categoría del libro
        const categories = await findById(categoryId);
        if (categories.length === 0) {
            return res.status(400).json({
                message: 'La categoría no fue encontrada en la base de datos.'
            });
        }

        // NOTA: El model devuelve un array (rows) aunque busquemos por ID.
        // Usamos [0] para obtener el único objeto de negocio que esperamos.
        const category = categories[0]

        //Generamos el uuid
        const booksId = uuidv4();

        await createBookModel({
            booksId, name, author, category
        });

        res.status(200).json({ message: 'Libro creado exitosamente.' })
    } catch (error) {
        console.error('Error al crear el libro.')
        res.status(500).json({ message: 'Error interno en el servidor.' })
    }
}

//Función para obtener los libros
export const getBooks = async (req, res) => {
    try {
        const books = await findAllBooks();
        if (books.length === 0) {
            res.status(409).json({
                message: 'No hay libros.'
            });
        };

        res.status(200).json(books);
    } catch (error) {
        console.error('Error al obtener los libros', error);
        res.status(500).json({
            message: 'Error interno en el servidor.'
        })
    }
}

//Función para traer el libro solo por el id
export const getBookId = async (req, res) => {
    const { booksId } = req.params;
    try {
        const findBook = await findBookById(booksId);
        if (findBook.length === 0) {
            return res.status(409).json({
                message: 'No se encontro el libro.'
            })
        }
        res.status(200).json(findBook);
    } catch (error) {
        console.error('Error al traer el libro', error);
        res.status(500).json({
            message: 'Error interno en el servidor.'
        })
    }
}

//Función para actualizar el libro
export const UpdateBook = async (req, res) => {
    const { booksId } = req.params;
    const { name, author, categoryId } = req.body;

    try {
        //Validación
        if (!name || !author || !categoryId || name.trim() === '' || author.trim() === '' || String(categoryId).trim() === '') {
            return res.status(400).json({
                message: 'Los campos son obligatorios'
            })
        }

        //Verificar si el nombre existe
        const duplicates = await findDuplicateName(name, booksId);

        if (duplicates.length > 0) {
            return res.status(409).json({
                message: 'El nombre ya existe.'
            });
        }

        //actualizar el libro
        const book = await updateBooks({ booksId, name, author, categoryId });
        if (!book) {
            return res.status(409).json({
                message: 'No se puede actualizar el libro.'
            });
        }

        res.status(200).json({
            message: 'Libro actualizado exitosamente.',
            book: { booksId, name, author, categoryId }
        });
    } catch (error) {
        console.error('Error al actualizar el libro, ', error);
        res.status(500).json({
            message: 'Error interno en el servidor.'
        })
    }
}

export const deleteBook = async (req, res) => {
    const { booksId } = req.params;

    try {
        const BooksDelete = await findBookById(booksId);
        if (BooksDelete.length === 0) {
            res.status(409).json({
                message: 'No se encontro el libro.'
            })
            return;
        };

        await deleteBookId(booksId);

        res.status(200).json({
            message: 'Libro eliminado exitosamente.'
        });
    } catch (error) {
        console.error('Error al eliminar el libro, ', error);
        res.status(500).json({
            message: 'Error interno en el servidor.'
        })
    }
}