import { useCallback, useEffect, useState } from 'react';
import { NotesForm } from './components/NotesForm';
import { NotesList } from './components/NotesList';
import type { Note } from './types';

const API_URL = 'http://localhost:7070/notes';

export default function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadNotes = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error(`Ошибка сервера: ${res.status}`);
      const data: Note[] = await res.json();
      setNotes(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Не удалось загрузить заметки');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadNotes();
  }, [loadNotes]);

  const addNote = async (content: string) => {
    setError(null);
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: 0, content }),
      });
      if (!res.ok) throw new Error(`Не удалось добавить заметку (${res.status})`);
      await loadNotes(); // после добавления перезагружаем список
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Ошибка при добавлении');
    }
  };

  const deleteNote = async (id: number) => {
    setError(null);
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      if (!res.ok && res.status !== 204) {
        throw new Error(`Не удалось удалить заметку (${res.status})`);
      }
      await loadNotes(); // после удаления перезагружаем список
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Ошибка при удалении');
    }
  };

  return (
    <div style={{ maxWidth: 480, margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h1>Заметки</h1>
      <NotesForm onAdd={addNote} />
      {error && <p style={{ color: 'crimson' }}>⚠ {error}</p>}
      {loading && <p>Загрузка…</p>}
      <button onClick={loadNotes} disabled={loading}>🔄 Обновить</button>
      <NotesList notes={notes} onDelete={deleteNote} />
    </div>
  );
}
