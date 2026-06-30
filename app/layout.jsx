import "../styles/globals.css";

export const metadata = {
  title: "Lista de quehaceres",
  description: "Aplicación para gestionar tareas pendientes",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
