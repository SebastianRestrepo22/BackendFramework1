import { Link, Outlet } from "react-router-dom"

export const Dashboard = () => {

    const logout = () => {
        localStorage.removeItem('token');
    }

    return (
        <>
            <nav>
                <ul>
                    <li>
                        <Link to='/dashboard/categories'>Categorias</Link>
                    </li>

                    <li>
                        <Link to='/dashboard/books'>Libros</Link>
                    </li>

                    <li>
                        <Link onClick={ logout } to='/'>Salir</Link>
                    </li>
                </ul>
            </nav>
            <Outlet />
        </>
    )
}