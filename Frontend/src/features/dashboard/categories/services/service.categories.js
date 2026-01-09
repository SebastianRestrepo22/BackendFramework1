import axios from "axios";

const url = 'http://localhost:3000/';

// Listar las categorías
export const GetDataCategories = async () => {
    try {
        const token = localStorage.getItem('token');

        const response = await axios.get(
            url + 'api/category/getCategories',
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        return response;
    } catch (error) {
        return { status: false, message: "Error al obtener las categorias", error };
    }
};


// Crear las categorías
export const postDataCategories = async (data) => {
    const token = localStorage.getItem('token');

    try {
        const response = await axios.post(url + 'api/category/createCategory', data,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        )
        return response
    } catch (error) {
        return { status: false, message: "Error al crear la categoría", error }
    }
}

// Actualizar las categorías
export const updateDataCategories = async (id, data) => {
    const token = localStorage.getItem('token');

    try {
        const response = await axios.put(url + `api/category/updateCategory/${id}`, data,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );
        return response;
    } catch (error) {
        return { status: false, message: "Error al actualizar la categoria", error };
    }
}

// Eliminar una categoría
export const deleteDataCategories = async (id) => {
    const token = localStorage.getItem('token');

    try {
        const response = await axios.delete(url + `api/category/deleteCategory/${id}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );
        return response;
    } catch (error) {
        return { status: false, message: "Error al eliminar la categoría", error };
    }
}

