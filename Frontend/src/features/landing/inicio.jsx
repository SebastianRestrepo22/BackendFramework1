import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from 'axios';

export const Inicio = () => {
    const navigate = useNavigate();
    //Registro
    const [values, setValues] = useState({
        name: "",
        email: "",
        password: ""
    });

    const handleChanges = (e) => {
        const { name, value } = e.target;
        setValues(prev => ({ ...prev, [name]: value }));
    };


    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.post("http://localhost:3000/api/users/register", values);

            if (response.status === 201) {
                alert('Registro exitoso');
                setValues({
                    name: "",
                    email: "",
                    password: ""
                })
            }
        } catch (error) {
            console.error('Error en el registro: ', error);
            alert(error.response?.data?.message || "Error al registrar")
        }
    }

    //Login

    const [valuesLogin, setValuesLogin] = useState({
        email: "",
        password: ""
    });

    const handleChangesLogin = (e) => {
        setValuesLogin({ ...valuesLogin, [e.target.name]: e.target.value });
    };

    const handleSubmitLogin = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.post("http://localhost:3000/api/users/login", valuesLogin);
            const token = response.data.token;
            localStorage.setItem('token', token);
            navigate('/dashboard/categories')
        } catch (error) {
            console.error('Error en el login: ', error);
            alert(error.response?.data?.message || "Error al iniciar sesión");
        }
    }

    return (
        <>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-start', marginTop: '50px' }}>
                {/* Formulario registro*/}

                <div style={{ margin: '20px', justifyContent: "center" }}>
                    <form onSubmit={handleSubmit}>
                        <div style={{ marginBottom: '10px' }}>
                            <label>Nombre</label>
                            <input type="text" name="name" onChange={handleChanges} />
                        </div>

                        <div style={{ marginBottom: '10px' }}>
                            <label>Email</label>
                            <input type="text" name="email" onChange={handleChanges} />
                        </div>

                        <div style={{ marginBottom: '10px' }}>
                            <label>Contraseña</label>
                            <input type="password" name="password" onChange={handleChanges} />
                        </div>

                        <div style={{ marginBottom: '10px' }}>
                            <button type="submit">Registrar</button>
                        </div>
                    </form>
                </div>

                {/* Formulario login*/}
                <div style={{ margin: '20px', justifyContent: "center" }}>
                    <form onSubmit={handleSubmitLogin}>
                        <div style={{ marginBottom: '10px' }}>
                            <label>Email</label>
                            <input type="text" name='email' onChange={handleChangesLogin} />
                        </div>

                        <div style={{ marginBottom: '10px' }}>
                            <label>Contraseña</label>
                            <input type="password" name='password' onChange={handleChangesLogin} />
                        </div>

                        <div style={{ marginBottom: '10px' }}>
                            <button type="submit">Ingresar</button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}