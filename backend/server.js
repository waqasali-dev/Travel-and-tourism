import express from 'express';
import pg from 'pg';

const app = express();
const Pool = pg.Pool;

const db = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'tour_company',
    password: 'postgres',
    port: 5432,
});



app.listen(3001, () => {
    console.log("Server is running on port 3001");
});