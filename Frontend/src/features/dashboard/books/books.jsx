import { useEffect, useState } from "react";
import { deleteDataBooks, GetDataBooks, postDataBooks, updateDataBooks } from "./services/service.books";
import { GetDataCategories } from "../categories/services/service.categories";

export const Books = () => {
    const [books, setBooks] = useState([]);
    const [categories, setCategories] = useState([]);
    const [isEditing, setIsEditing] = useState(false);

    const [values, setValues] = useState({
        booksId: '',
        name: '',
        author: '',
        categoryId: ''
    });

    //Función para cargar los roles
    const getBooks = async () => {
        try {
            const response = await GetDataBooks();
            setBooks(response.data);
        } catch (error) {
            console.error(error);
            setBooks([]);
        }
    }

    const deleteBooks = async (id) => {
        try {
            const response = await deleteDataBooks(id);
            getBooks();
        } catch (error) {
            console.error(error);
            setBooks([]);
        }
    }


    useEffect(() => {
        getBooks();
    }, []);


    const handleChanges = (e) => {
        const { name, value } = e.target;
        setValues(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = isEditing
                ? await updateDataBooks(values.booksId, {
                    name: values.name,
                    author: values.author,
                    categoryId: values.categoryId
                })
                : await postDataBooks(values);

            if (response.status >= 200 && response.status < 300) {
                alert(isEditing ? 'Libro editado' : 'Libro creado');

                setValues({ booksId: '', name: '', author: '', categoryId: '' });
                setIsEditing(false);
                getBooks();
            }
        } catch (error) {
            console.error('Error en la operación:', error);
            alert(error.response?.data?.message || 'Error en la operación');
        }
    };

    const handleEditClick = (book) => {
        setValues({
            booksId: book.booksId,
            name: book.name,
            author: book.author,
            categoryId: book.categoryId
        });
        setIsEditing(true);
    };

    const getCategories = async () => {
        try {
            const response = await GetDataCategories();
            setCategories(response.data);
        } catch (error) {
            console.error(error);
            setCategories([]);
        }
    }

    useEffect(() => {
        getCategories();
    }, []);

    //Buscar el nombre de la categoría
    const getCategoryName = (categoryId) => {
        const category = categories.find(c => c.categoryId === categoryId);
        return category ? category.name : 'Sin categoría';
    };


    return (
        <>
            <div>
                <div>
                    <form onSubmit={handleSubmit}>
                        <div>
                            <label>Name</label>
                            <input type="text" name="name" value={values.name} onChange={handleChanges} />
                        </div>

                        <div>
                            <label>Author</label>
                            <input type="text" name="author" value={values.author} onChange={handleChanges} />
                        </div>

                        <div>
                            <label>CategoryId</label>
                            <select name="categoryId" value={values.categoryId} onChange={handleChanges}>
                                <option value="">Selecciona una opción</option>
                                {categories.map((category) =>
                                    <option key={category.categoryId} value={category.categoryId}>{category.name}</option>
                                )}
                            </select>
                        </div>
                        <div>
                            <button type="submit">
                                {isEditing ? 'Actualizar' : 'Registrar'}
                            </button>
                            {isEditing && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        setIsEditing(false);
                                        setValues({ booksId: '', name: '', author: '', categoryId: '' });
                                    }}
                                >
                                    Cancelar
                                </button>
                            )}
                        </div>
                    </form>
                </div>

                <div>
                    <table style={{ marginTop: '20px' }}>
                        <thead>
                            <tr>
                                <th style={{ border: 'solid 1px' }}>id</th>
                                <th style={{ border: 'solid 1px' }}>Name</th>
                                <th style={{ border: 'solid 1px' }}>Author</th>
                                <th style={{ border: 'solid 1px' }}>CategoryId</th>
                            </tr>
                        </thead>
                        <tbody>
                            {books.map((book) =>
                                <tr key={book.booksId}>
                                    <td style={{ border: 'solid 1px' }}>{(book.booksId).slice(0, 2)}</td>
                                    <td style={{ border: 'solid 1px' }}>{book.name}</td>
                                    <td style={{ border: 'solid 1px' }}>{book.author}</td>
                                    <td style={{ border: 'solid 1px' }}>{getCategoryName(book.categoryId)}</td>
                                    <td style={{ border: 'solid 1px' }}>
                                        <button onClick={() => handleEditClick(book)}>Editar</button>
                                        <button onClick={() => deleteBooks(book.booksId)}
                                        >Eliminar</button>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    )
}