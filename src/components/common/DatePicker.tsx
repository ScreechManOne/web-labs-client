import { DayPicker } from 'react-day-picker';
import { uk } from 'react-day-picker/locale';
import 'react-day-picker/style.css';

export function DatePicker({
  value,
  onChange,
}: {
  value?: Date;
  onChange: (d: Date | undefined) => void;
}) {
  return (
    <DayPicker mode="single" locale={uk} selected={value} onSelect={onChange} weekStartsOn={1} />
  );
}
