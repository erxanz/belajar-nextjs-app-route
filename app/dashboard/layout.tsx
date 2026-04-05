export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section>
      <nav>
        <p>Dashboard Menu</p>
      </nav>

      <div>{children}</div>
    </section>
  );
}
