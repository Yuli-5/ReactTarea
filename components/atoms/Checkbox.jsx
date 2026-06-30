export default function Checkbox({ checked, onChange }) {
  return (
    <input
      type="checkbox"
      checked={checked}
      onChange={onChange}
      className="w-4 h-4 accent-blue-500 cursor-pointer flex-shrink-0"
    />
  );
}
