import dbPool from "../lib/db.js"

export const findNameCategory = async (name) => {
    //NOTA: el rows lo utilizamos cuando queremos traer datos especificos, pero cuando es con el
    //INSERT, DELETE O UPDATE no se utiliza ya que ese devuelve un result
    const [rows] = await dbPool.query(
        'SELECT * FROM category WHERE name = ?',
        [name]
    );
    return rows;
};

export const createCategories = async ({ categoryId, name }) => {
    await dbPool.query(
        "INSERT INTO category (categoryId, name) VALUES (?, ?)",
        [categoryId, name]
    );
};

export const findAllCategories = async () => {
    const [rows] = await dbPool.query(
        'SELECT * FROM category',
    );
    return rows;
};

export const findById = async (categoryId) => {
    const [rows] = await dbPool.query(
        'SELECT * FROM category WHERE categoryId = ?',
        [categoryId]
    );
    return rows;
};

export const updateCategories = async ({ categoryId, name }) => {
    await dbPool.query(
        'UPDATE category SET name = ? WHERE categoryId = ?',
        [name, categoryId]
    )
    return name;
}

export const findDuplicateName = async (name, categoryId) => {
    const [rows] = await dbPool.query(
        'SELECT categoryId FROM category WHERE name = ? AND categoryId != ?',
        [name, categoryId]
    );
    return rows;
};

export const deleteCategories = async (categoryId) => {
    await dbPool.query(
        'DELETE FROM category WHERE categoryId = ?',
        [categoryId]
    )
}