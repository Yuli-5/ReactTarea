import Checkbox from "../atoms/Checkbox";
import IconButton from "../atoms/IconButton";

export default function TaskItem({ task, onToggle, onRemove }) {
  return (
    <li className="flex items-center gap-2 group">
      <Checkbox checked={task.done} onChange={() => onToggle(task.id)} />
      <span
        onClick={() => onToggle(task.id)}
        className={
          "flex-1 text-base cursor-pointer select-none " +
          (task.done ? "text-blue-400 line-through" : "text-white")
        }
      >
        {task.text}
      </span>
      <IconButton onClick={() => onRemove(task.id)} label="Eliminar tarea">
        ✕
      </IconButton>
    </li>
  );
}
