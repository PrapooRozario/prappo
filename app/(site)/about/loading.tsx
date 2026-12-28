export default function AboutLoading() {
  return (
    <div
      className="pt-28 md:pt-36 pb-16 min-h-screen"
      style={{ backgroundColor: "var(--theme-canvas)" }}
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div
            className="lg:col-span-8 h-[400px] border animate-pulse"
            style={{
              backgroundColor: "var(--theme-surface)",
              borderColor: "var(--theme-line-subtle)",
            }}
          />
          <div
            className="lg:col-span-4 h-[400px] border animate-pulse"
            style={{
              backgroundColor: "var(--theme-surface)",
              borderColor: "var(--theme-line-subtle)",
            }}
          />
        </div>
      </div>
    </div>
  );
}
