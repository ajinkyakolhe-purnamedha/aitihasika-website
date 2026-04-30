export function Divider() {
  return (
    <div className="mx-auto flex max-w-[1100px] items-center gap-3.5 px-6 py-12">
      <div className="h-px flex-1 bg-rule" />
      <div
        className="font-display text-terracotta"
        style={{ fontSize: 14, letterSpacing: "0.3em" }}
        aria-hidden
      >
        ❋
      </div>
      <div className="h-px flex-1 bg-rule" />
    </div>
  );
}
