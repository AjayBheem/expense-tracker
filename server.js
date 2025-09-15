const express = require("express");
const { open } = require("sqlite");
const path = require("path");
const sqlite3 = require("sqlite3");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

let db = null;
const dbPath = path.join(__dirname, "database.db");

// Initialize DB and server
const initializeDBandServer = async () => {
  try {
    db = await open({
      filename: dbPath,
      driver: sqlite3.Database,
    });

    await db.exec(`
      CREATE TABLE IF NOT EXISTS transactions(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        type TEXT,
        amount INTEGER,
        category TEXT,
        date TEXT
      );
    `);

    app.listen(4000, () => {
      console.log("Server is running on port 4000");
    });
  } catch (e) {
    console.log(`DB error: ${e.message}`);
    process.exit(1);
  }
};
initializeDBandServer();

// Health check route
app.get("/", async (req, res) => {
  res.send("Server is running perfectly");
});

// GET all transactions
app.get("/transactions", async (req, res) => {
  try {
    const transactions = await db.all("SELECT * FROM transactions");
    res.json(transactions);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// POST - Add new transaction
app.post("/transactions", async (req, res) => {
  try {
    const { type, amount, category, date } = req.body;
    const query = `
      INSERT INTO transactions (type, amount, category, date)
      VALUES (?, ?, ?, ?);
    `;
    const result = await db.run(query, [type, amount, category, date]);
    // Send back the inserted ID
    res.json({ id: result.lastID, message: "Transaction Added Successfully" });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// PUT - Update transaction
app.put("/transactions/:id", async (req, res) => {
  try {
    const id = Number(req.params.id); // ensure it's a number
    const { type, amount, category, date } = req.body;
    const query = `
      UPDATE transactions
      SET type = ?, amount = ?, category = ?, date = ?
      WHERE id = ?;
    `;
    await db.run(query, [type, amount, category, date, id]);
    res.json({ message: "Transaction Updated Successfully" });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// DELETE - Delete transaction
app.delete("/transactions/:id", async (req, res) => {
  try {
    const id = Number(req.params.id); // ensure it's a number
    const query = `DELETE FROM transactions WHERE id = ?;`;
    await db.run(query, [id]);
    res.json({ message: "Transaction Deleted Successfully" });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});
