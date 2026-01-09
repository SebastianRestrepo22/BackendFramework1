import { Route, Routes } from 'react-router-dom';
import { Inicio } from '../features/landing/inicio';
import { Dashboard } from '../features/dashboard/dashboard';
import { Books } from '../features/dashboard/books/books';
import { Categories } from '../features/dashboard/categories/categories';

export const Routers = () => {
    return (
        <Routes>
            <Route path='/' element={<Inicio />} />

            <Route path='/dashboard' element={<Dashboard />}>
                <Route path='books' element={<Books />} />
                <Route path='categories' element={<Categories />} />
            </Route>
        </Routes>
    )
}