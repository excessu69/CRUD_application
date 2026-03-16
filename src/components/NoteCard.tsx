import type { Note } from "../App";

interface NoteCardProps {
  note: Note;
  onDelete: (id: number) => void;
}

function NoteCard({ note, onDelete }: NoteCardProps) {
  const handleDelete = () => {
    onDelete(note.id);
  };

  return (
    <div className="note-card">
      <button
        className="delete-button"
        type="button"
        onClick={handleDelete}
        aria-label={`Удалить заметку ${note.id}`}
      >
        ×
      </button>

      <p className="note-content">{note.content}</p>
    </div>
  );
}

export default NoteCard;
