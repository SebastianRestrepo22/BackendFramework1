import axios from "axios";

const url = 'http://localhost:3000/';

// Listar los libros
export const GetDataBooks = async () => {
    try {
        const token = localStorage.getItem('token');

        const response = await axios.get(
            url + 'api/book/getBooks',
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        return response;
    } catch (error) {
        return { status: false, message: "Error al obtener los libros", error };
    }
};


// Crear los libros
export const postDataBooks = async (data) => {
    const token = localStorage.getItem('token');

    try {
        const response = await axios.post(url + 'api/book/createBook', data,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        )
        return response
    } catch (error) {
        return { status: false, message: "Error al crear el libro", error }
    }
}

// Actualizar los libros
export const updateDataBooks = async (id, data) => {
    const token = localStorage.getItem('token');

    try {
        const response = await axios.put(url + `api/book/updateBook/${id}`, data,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );
        return response;
    } catch (error) {
        return { status: false, message: "Error al actualizar el libro", error };
    }
}

// Eliminar un libro
export const deleteDataBooks = async (id) => {
    const token = localStorage.getItem('token');

    try {
        const response = await axios.delete(url + `api/book/deleteBook/${id}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );
        return response;
    } catch (error) {
        return { status: false, message: "Error al eliminar el libro", error };
    }
}

