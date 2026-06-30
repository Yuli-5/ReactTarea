export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-6">
      {children}
    </div>
  );
}
