export default function IconButton({ onClick, label, children }) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className="text-slate-400 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity px-1"
    >
      {children}
    </button>
  );
}
