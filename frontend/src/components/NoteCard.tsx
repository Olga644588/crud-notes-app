import type { Note } from '../types';

type Props = {
  note: Note;
  onDelete: (id: number) => void;
};

export function NoteCard({ note, onDelete }: Props) {
  return (
    <div
      style={{
        border: '1px solid #ddd',
        borderRadius: 8,
        padding: 12,
        marginTop: 8,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
    >
      <span>{note.content}</span>
      <button
        onClick={() => onDelete(note.id)}
        aria-label={`Удалить заметку ${note.id}`}
        style={{
          background: 'none',
          border: 'none',
          color: 'crimson',
          fontSize: 18,
          cursor: 'pointer',
        }}
      >
        ✕
      </button>
    </div>
  );
}
