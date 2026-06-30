import Button from "../atoms/Button";

export default function TaskActions({ onClearAll, onClearDone }) {
  return (
    <div className="flex gap-3">
      <Button onClick={onClearAll}>Eliminar todo</Button>
      <Button onClick={onClearDone}>Eliminar completados</Button>
    </div>
  );
}
