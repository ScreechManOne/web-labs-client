import {
  Combobox,
  ComboboxButton,
  ComboboxInput,
  ComboboxOption,
  ComboboxOptions,
} from '@headlessui/react';
import { useState } from 'react';

interface Option {
  id: number;
  label: string;
}

/** Випадаючий список з пошуком (Headless UI Combobox) */
export function SearchSelect({
  options,
  value,
  onChange,
  placeholder = 'Почніть вводити…',
}: {
  options: Option[];
  value: Option | null;
  onChange: (o: Option | null) => void;
  placeholder?: string;
}) {
  const [query, setQuery] = useState('');
  const filtered =
    query === ''
      ? options
      : options.filter((o) => o.label.toLowerCase().includes(query.toLowerCase()));

  return (
    <Combobox value={value} onChange={onChange} onClose={() => setQuery('')}>
      <div className="relative">
        <ComboboxInput
          aria-label="Пошук"
          displayValue={(o: Option | null) => o?.label ?? ''}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className="w-full rounded-lg border border-gray-300 bg-white py-2 pr-8 pl-3 text-sm dark:border-gray-700 dark:bg-gray-900"
        />
        <ComboboxButton
          className="absolute inset-y-0 right-0 px-2 text-gray-500"
          aria-label="Відкрити список"
        >
          ▾
        </ComboboxButton>
      </div>
      <ComboboxOptions
        anchor="bottom start"
        className="z-50 w-(--input-width) rounded-lg border border-gray-200 bg-white p-1 shadow-lg empty:invisible dark:border-gray-700 dark:bg-gray-900"
      >
        {filtered.map((o) => (
          <ComboboxOption
            key={o.id}
            value={o}
            className="cursor-pointer rounded-md px-3 py-1.5 text-sm data-focus:bg-primary-100 dark:data-focus:bg-primary-900/50"
          >
            {o.label}
          </ComboboxOption>
        ))}
        {filtered.length === 0 && (
          <div className="px-3 py-1.5 text-sm text-gray-500">Нічого не знайдено</div>
        )}
      </ComboboxOptions>
    </Combobox>
  );
}
