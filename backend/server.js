import express from 'express';
import pg from 'pg';
import bcrypt from 'bcrypt';
import cors from 'cors';

const app = express();
app.use(express.json());
const Pool = pg.Pool;

// let's allow localhost:3000 to access the backend
// const cors = require('cors');
app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true
}));

const db = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'tour_company',
    password: 'postgres',
    port: 5432,
});

app.get("/", (req, res) => {
    res.send("Hello World!");
});

app.post("/api/users/signup", async (req, res) => {
    const { name, identifier, password } = req.body;
    console.log(identifier);

    const hashedPassword = await bcrypt.hash(password, 10);

    const query = "INSERT INTO users (full_name, email, password_hash) VALUES ($1, $2, $3) RETURNING *";
    const values = [name, identifier, hashedPassword];

    try {
        const result = await db.query(query, values);
        res.status(201).json(result.rows[0]);
    } catch (error) {
        console.error("Error creating user:", error);
        res.status(500).json({ error: "Failed to create user" });
    }
});

app.post("/api/users/login", async (req, res) => {
    const { identifier, password } = req.body;
    console.log(identifier);

    const query = "SELECT * FROM users WHERE email = $1";
    const values = [identifier];

    try {
        const result = await db.query(query, values);
        if (result.rows.length === 0) {
            res.status(401).json({ error: "User not found" });
            return;
        }

        const user = result.rows[0];
        const isPasswordValid = await bcrypt.compare(password, user.password_hash);
        if (!isPasswordValid) {
            res.status(401).json({ error: "Invalid password" });
            return;
        }

        res.status(200).json(user);
    } catch (error) {
        console.error("Error logging in user:", error);
        res.status(500).json({ error: "Failed to log in user" });
    }
});



app.listen(5000, () => {
    console.log("Server is running on port 5000");
});