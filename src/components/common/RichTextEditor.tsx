import { EditorContent, useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';

/** Rich text редактор (Tiptap). Завантажується ліниво через lazy(), щоб не збільшувати основний бандл */
export default function RichTextEditor({
  value,
  onChange,
}: {
  value: string;
  onChange: (html: string) => void;
}) {
  const editor = useEditor({
    extensions: [StarterKit],
    content: value,
    onUpdate: ({ editor: e }) => onChange(e.getHTML()),
  });
  if (!editor) return null;
  const btn = (label: string, active: boolean, run: () => void) => (
    <button
      type="button"
      onClick={run}
      className={`rounded px-2 py-1 text-sm ${active ? 'bg-primary-100 text-primary-700' : 'hover:bg-gray-100 dark:hover:bg-gray-800'}`}
    >
      {label}
    </button>
  );
  return (
    <div className="rounded-lg border border-gray-300 dark:border-gray-700">
      <div className="flex gap-1 border-b border-gray-200 p-1 dark:border-gray-800">
        {btn('Ж', editor.isActive('bold'), () => editor.chain().focus().toggleBold().run())}
        {btn('К', editor.isActive('italic'), () => editor.chain().focus().toggleItalic().run())}
        {btn('H2', editor.isActive('heading', { level: 2 }), () =>
          editor.chain().focus().toggleHeading({ level: 2 }).run()
        )}
        {btn('• Список', editor.isActive('bulletList'), () =>
          editor.chain().focus().toggleBulletList().run()
        )}
      </div>
      <EditorContent editor={editor} className="p-3" />
    </div>
  );
}
