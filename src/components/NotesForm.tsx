import { useState } from "react";
import type { FormEvent, ChangeEvent } from "react";

interface NotesFormProps {
  onAddNote: (content: string) => Promise<void>;
}

function NotesForm({ onAddNote }: NotesFormProps) {
  const [content, setContent] = useState<string>("");
  const [error, setError] = useState<string>("");

  const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    setContent(event.target.value);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedContent = content.trim();

    if (!trimmedContent) {
      setError("Введите текст заметки");
      return;
    }

    setError("");

    await onAddNote(trimmedContent);
    setContent("");
  };

  return (
    <div className="new-note-section">
      <h2 className="new-note-title">New Note</h2>

      <form className="note-form" onSubmit={handleSubmit}>
        <textarea
          className="note-textarea"
          value={content}
          onChange={handleChange}
        />

        <button
          className="submit-button"
          type="submit"
          aria-label="Добавить заметку"
        >
          ➤
        </button>
      </form>

      {error ? <p className="error-message">{error}</p> : null}
    </div>
  );
}

export default NotesForm;
