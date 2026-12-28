import { Toast } from "@/components/ui";

export const metadata = {
  title: "Studio Admin",
  description: "Portfolio management dashboard",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className="min-h-screen font-sans antialiased"
      style={{
        backgroundColor: "var(--theme-canvas)",
        color: "var(--theme-ink)",
      }}
    >
      {children}
      <Toast />
    </div>
  );
}
