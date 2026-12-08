import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCorners,
  useDroppable,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { PRIORITY_LABELS, TASK_STATUSES } from '@/constants';
import type { Task, TaskStatus } from '@/types/api.types';
import { Badge } from './Badge';

function TaskCard({ task }: { task: Task }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: task.id,
    data: { status: task.status },
  });
  return (
    <li
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      {...attributes}
      {...listeners}
      className={`cursor-grab rounded-lg border border-gray-200 bg-white p-3 text-sm shadow-sm dark:border-gray-700 dark:bg-gray-800 ${isDragging ? 'opacity-50' : ''}`}
    >
      <p className="font-medium">{task.title}</p>
      <div className="mt-2 flex items-center justify-between">
        <Badge
          tone={task.priority === 'URGENT' ? 'red' : task.priority === 'HIGH' ? 'yellow' : 'gray'}
        >
          {PRIORITY_LABELS[task.priority]}
        </Badge>
        {task.assignee && <span className="text-xs text-gray-500">{task.assignee.name}</span>}
      </div>
    </li>
  );
}

function Column({ status, title, tasks }: { status: TaskStatus; title: string; tasks: Task[] }) {
  const { setNodeRef, isOver } = useDroppable({ id: status, data: { status } });
  return (
    <section
      ref={setNodeRef}
      aria-label={title}
      className={`flex min-h-48 flex-col rounded-xl bg-gray-100 p-3 dark:bg-gray-900 ${isOver ? 'ring-2 ring-primary-400' : ''}`}
    >
      <h3 className="mb-2 text-sm font-semibold">
        {title} <span className="text-gray-500">({tasks.length})</span>
      </h3>
      <SortableContext items={tasks.map((t) => t.id)} strategy={verticalListSortingStrategy}>
        <ul className="flex flex-1 flex-col gap-2">
          {tasks.map((t) => (
            <TaskCard key={t.id} task={t} />
          ))}
        </ul>
      </SortableContext>
    </section>
  );
}

/** Канбан-дошка: перетягування задач між колонками і в межах колонки (миша та клавіатура) */
export function KanbanBoard({
  tasks,
  onMove,
}: {
  tasks: Task[];
  onMove: (id: number, status: TaskStatus, position: number) => void;
}) {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );
  const byStatus = (s: TaskStatus) =>
    tasks.filter((t) => t.status === s).sort((a, b) => a.position - b.position);

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over) return;
    const task = tasks.find((t) => t.id === active.id);
    if (!task) return;
    const overStatus = (over.data.current?.status ?? over.id) as TaskStatus;
    const column = byStatus(overStatus).filter((t) => t.id !== task.id);
    const overIndex = column.findIndex((t) => t.id === over.id);
    const position = overIndex === -1 ? column.length : overIndex;
    if (overStatus === task.status && position === task.position) return;
    onMove(task.id, overStatus, position);
  }

  return (
    <DndContext sensors={sensors} collisionDetection={closestCorners} onDragEnd={handleDragEnd}>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {TASK_STATUSES.map((s) => (
          <Column key={s.id} status={s.id} title={s.title} tasks={byStatus(s.id)} />
        ))}
      </div>
    </DndContext>
  );
}
