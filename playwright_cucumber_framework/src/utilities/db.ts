import mysql from "mysql2/promise";

const pool = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "",
    database: "vtigercrm4_2",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

export default pool;



export async function executeQuery(query: string) {

    const [rows] = await pool.execute(query);

    return rows;
}