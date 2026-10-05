export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-dvh bg-gray-200">
      <div className="flex min-h-dvh items-center justify-center px-4 py-8">
        {children}
      </div>
    </main>
  );
}
