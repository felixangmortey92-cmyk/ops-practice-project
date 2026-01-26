const express = require('express');
const cors = require('cors');
const { open } = require('sqlite');
const sqlite3 = require('sqlite3');

const app = express();
app.use(cors());
app.use(express.json());

let db;

// Initialize Database
(async () => {
    db = await open({
        filename: './database.sqlite',
        driver: sqlite3.Database
    });

    await db.exec(`
        CREATE TABLE IF NOT EXISTS properties (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT,
            price REAL
        );
    `);

    // Check if empty and seed
    const count = await db.get('SELECT COUNT(*) as count FROM properties');
    if (count.count === 0) {
        await db.run('INSERT INTO properties (title, price) VALUES (?, ?)', 'Beach House', 250000);
        await db.run('INSERT INTO properties (title, price) VALUES (?, ?)', 'Mountain Cabin', 150000);
    }
})();

app.get('/api/properties', async (req, res) => {
    const rows = await db.all('SELECT * FROM properties');
    res.json(rows);
});

app.listen(5000, () => console.log('🚀 API running with SQLite at port 5000'));