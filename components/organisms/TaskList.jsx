import TaskItem from "../molecules/TaskItem";

export default function TaskList({ tasks, onToggle, onRemove }) {
  if (tasks.length === 0) {
    return (
      <p className="text-slate-400 text-sm italic mb-8">
        No hay tareas pendientes.
      </p>
    );
  }

  return (
    <ul className="mb-8 space-y-2">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onRemove={onRemove}
        />
      ))}
    </ul>
  );
}
