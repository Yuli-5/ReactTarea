export default function Button({ children, onClick, type = "button" }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className="text-sm font-medium px-4 py-2 rounded-sm transition-colors bg-slate-200 hover:bg-white text-slate-800"
    >
      {children}
    </button>
  );
}
