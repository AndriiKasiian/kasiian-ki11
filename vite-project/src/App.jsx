import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [cards, setCards] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    async function loadCards() {
      const response = await fetch("http://localhost:5000/api/cards");
      const data = await response.json();
      setCards(data);
    }

    loadCards();
  }, []);

  async function loadCards() {
    const response = await fetch("http://localhost:5000/api/cards");
    const data = await response.json();
    setCards(data);
  }

  async function saveCard(e) {
    e.preventDefault();

    if (editingId) {
      await fetch(`http://localhost:5000/api/cards/${editingId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title, description }),
      });
    } else {
      await fetch("http://localhost:5000/api/cards", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title, description }),
      });
    }

    setTitle("");
    setDescription("");
    setEditingId(null);
    loadCards();
  }

  function startEdit(card) {
    setEditingId(card.id);
    setTitle(card.title);
    setDescription(card.description);
  }

  function cancelEdit() {
    setEditingId(null);
    setTitle("");
    setDescription("");
  }

  async function deleteCard(id) {
    await fetch(`http://localhost:5000/api/cards/${id}`, {
      method: "DELETE",
    });

    loadCards();
  }

  return (
    <div className="container">
      <h1>Картки</h1>

      <form onSubmit={saveCard}>
        <input
          type="text"
          placeholder="Назва картки"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          placeholder="Опис картки"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <button type="submit">
          {editingId ? "Зберегти зміни" : "Додати картку"}
        </button>

        {editingId && (
          <button type="button" className="cancel-btn" onClick={cancelEdit}>
            Скасувати
          </button>
        )}
      </form>

      <div className="cards">
        {cards.map((card) => (
          <div className="card" key={card.id}>
            <h2>{card.title}</h2>
            <p>{card.description}</p>

            <div className="card-actions">
              <button type="button" onClick={() => startEdit(card)}>
                Редагувати
              </button>

              <button
                type="button"
                className="delete-btn"
                onClick={() => deleteCard(card.id)}
              >
                Видалити
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
