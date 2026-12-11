import type { Note } from '../types';
import { NoteCard } from './NoteCard';

type Props = {
  notes: Note[];
  onDelete: (id: number) => void;
};

export function NotesList({ notes, onDelete }: Props) {
  if (notes.length === 0) {
    return <p>Заметок пока нет — добавьте первую.</p>;
  }

  return (
    <div>
      {notes.map((note) => (
        <NoteCard key={note.id} note={note} onDelete={onDelete} />
      ))}
    </div>
  );
}
