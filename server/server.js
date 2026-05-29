import express from "express";
import cors from "cors";
import { db } from "./db.js";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.get("/api/cards", async (req, res) => {
  try {
    const [cards] = await db.query("SELECT * FROM cards ORDER BY id DESC");
    res.json(cards);
  } catch (error) {
    res.status(500).json({ message: "Помилка отримання карток" });
  }
});

app.post("/api/cards", async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title || !description) {
      return res.status(400).json({ message: "Заповніть всі поля" });
    }

    await db.query(
      "INSERT INTO cards (title, description) VALUES (?, ?)",
      [title, description]
    );

    res.json({ message: "Картку додано" });
  } catch (error) {
    res.status(500).json({ message: "Помилка додавання картки" });
  }
});

app.put("/api/cards/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description } = req.body;

    if (!title || !description) {
      return res.status(400).json({ message: "Заповніть всі поля" });
    }

    await db.query(
      "UPDATE cards SET title = ?, description = ? WHERE id = ?",
      [title, description, id]
    );

    res.json({ message: "Картку оновлено" });
  } catch (error) {
    res.status(500).json({ message: "Помилка редагування картки" });
  }
});

app.delete("/api/cards/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await db.query("DELETE FROM cards WHERE id = ?", [id]);

    res.json({ message: "Картку видалено" });
  } catch (error) {
    res.status(500).json({ message: "Помилка видалення картки" });
  }
});

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
