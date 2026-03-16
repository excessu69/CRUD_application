import { useEffect, useState } from "react";
import NotesForm from "./components/NotesForm";
import NotesList from "./components/NotesList";

export interface Note {
  id: number;
  content: string;
}

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:7070";
const NOTES_URL = `${API_URL}/notes`;

function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const loadNotes = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(NOTES_URL);

      if (!response.ok) {
        throw new Error("Не удалось загрузить заметки");
      }

      const data: Note[] = await response.json();
      setNotes(data);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Произошла неизвестная ошибка");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotes();
  }, []);

  const handleAddNote = async (content: string) => {
    setError("");

    try {
      const response = await fetch(NOTES_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: 0,
          content,
        }),
      });

      if (!response.ok) {
        throw new Error("Не удалось добавить заметку");
      }

      await loadNotes();
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Произошла неизвестная ошибка");
      }
    }
  };

  const handleDeleteNote = async (id: number) => {
    setError("");

    try {
      const response = await fetch(`${NOTES_URL}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Не удалось удалить заметку");
      }

      await loadNotes();
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Произошла неизвестная ошибка");
      }
    }
  };

  return (
    <div className="app">
      <div className="notes-header">
        <h1 className="notes-title">Notes</h1>

        <button
          className="refresh-button"
          type="button"
          onClick={loadNotes}
          aria-label="Обновить список заметок"
        >
          ↻
        </button>
      </div>

      {loading ? <p className="status-message">Загрузка...</p> : null}
      {error ? <p className="error-message">{error}</p> : null}

      <NotesList notes={notes} onDelete={handleDeleteNote} />
      <NotesForm onAddNote={handleAddNote} />
    </div>
  );
}

export default App;
