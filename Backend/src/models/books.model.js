import dbPool from "../lib/db.js";

export const findNameBook = async (name) => {
    //NOTA: el rows lo utilizamos cuando queremos traer datos especificos, pero cuando es con el
    //INSERT, DELETE O UPDATE no se utiliza ya que ese devuelve un result
    const [rows] = await dbPool.query(
        'SELECT * FROM books WHERE name = ?',
        [name]
    );
    return rows;
};

export const createBookModel = async ({ booksId, name, author, category }) => {
    await dbPool.query(
        'INSERT INTO books (booksId, name, author, categoryId) VALUES (?, ?, ?, ?)',
        [booksId, name, author, category.categoryId]
    );
};

export const buscarCategoriaAsociada = async ( categoryId ) => {
    const [rows] = await dbPool.query(
        'SELECT * FROM books WHERE categoryId = ?',
        [categoryId]
    );
    return rows;
};

export const findAllBooks = async () => {
    const [rows] = await dbPool.query(
        'SELECT * FROM books'
    );
    return rows;
}

export const findBookById = async (booksId) => {
    const [rows] = await dbPool.query(
        'SELECT * FROM books WHERE booksId = ?',
        [booksId]
    );
    return rows;
};

export const updateBooks = async ({ booksId, name, author, categoryId }) => {
    await dbPool.query(
        'UPDATE books SET name = ?, author = ?, categoryId = ? WHERE booksId = ?',
        [name, author, categoryId, booksId]
    );
    return name, author, categoryId;
}

export const findDuplicateName = async (name, booksId) => {
    const [rows] = await dbPool.query(
        'SELECT booksId FROM books WHERE name = ? AND booksId != ?',
        [name, booksId]
    );
    return rows;
};

export const deleteBookId = async (booksId) => {
    await dbPool.query(
        'DELETE FROM books WHERE booksId = ?',
        [booksId]
    );
}