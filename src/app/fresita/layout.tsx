export default function FresitaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="bg-purple-200 text-black min-h-screen font-sans">
        {children}
      </body>
    </html>
  );
}
