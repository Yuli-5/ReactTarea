export default function TextInput({ value, onChange, placeholder }) {
  return (
    <input
      type="text"
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="flex-1 bg-slate-100 text-slate-800 placeholder-slate-400 rounded-sm px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-300"
    />
  );
}
