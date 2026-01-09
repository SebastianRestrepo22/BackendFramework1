import { useEffect, useState } from "react"
import { deleteDataCategories, GetDataCategories, postDataCategories, updateDataCategories } from "./services/service.categories"

export const Categories = () => {
    const [categories, setCategories] = useState([]);
    const [isEditing, setIsEditing] = useState(false);

    const [values, setValues] = useState({
        categoryId: '',
        name: ''
    });

    //Función para cargar los roles
    const getCategories = async () => {
        try {
            const response = await GetDataCategories();
            setCategories(response.data);
        } catch (error) {
            console.error(error);
            setCategories([]);
        }
    }

    const deleteCategories = async (id) => {
        try {
            const response = await deleteDataCategories(id);
            getCategories();
        } catch (error) {
            console.error(error);
            setCategories([]);
        }
    }


    useEffect(() => {
        getCategories();
    }, []);


    const handleChanges = (e) => {
        const { name, value } = e.target;
        setValues(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = isEditing
                ? await updateDataCategories(values.categoryId, {
                    name: values.name
                })
                : await postDataCategories(values);

            if (response.status >= 200 && response.status < 300) {
                alert(isEditing ? 'Categoría editada' : 'Categoría creada');

                setValues({ categoryId: '', name: '' });
                setIsEditing(false);
                getCategories();
            }
        } catch (error) {
            console.error('Error en la operación:', error);
            alert(error.response?.data?.message || 'Error en la operación');
        }
    };

    const handleEditClick = (category) => {
        setValues({
            categoryId: category.categoryId,
            name: category.name
        });
        setIsEditing(true);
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
                            <button type="submit">
                                {isEditing ? 'Actualizar' : 'Registrar'}
                            </button>
                            {isEditing && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        setIsEditing(false);
                                        setValues({ categoryId: '', name: '' });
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
                            </tr>
                        </thead>
                        <tbody>
                            {categories.map((category) =>
                                <tr key={category.categoryId}>
                                    <td style={{ border: 'solid 1px' }}>{(category.categoryId).slice(0, 2)}</td>
                                    <td style={{ border: 'solid 1px' }}>{category.name}</td>
                                    <td style={{ border: 'solid 1px' }}>
                                        <button onClick={() => handleEditClick(category)}>Editar</button>
                                        <button onClick={() => deleteCategories(category.categoryId)}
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