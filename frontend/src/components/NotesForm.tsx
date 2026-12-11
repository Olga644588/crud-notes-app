import { useState } from 'react';
import type { FormEvent } from 'react';

type Props = {
  onAdd: (content: string) => void;
};

export function NotesForm({ onAdd }: Props) {
  const [value, setValue] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) {
      setValidationError('Нельзя добавить пустую заметку');
      return;
    }
    setValidationError(null);
    onAdd(trimmed);
    setValue('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          if (validationError) setValidationError(null);
        }}
        placeholder="Текст заметки"
      />
      <button type="submit">Добавить</button>
      {validationError && <p style={{ color: 'crimson' }}>{validationError}</p>}
    </form>
  );
}
