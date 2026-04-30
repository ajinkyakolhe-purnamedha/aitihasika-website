import { Nav } from "@/components/Nav";

export default function Page() {
  return (
    <>
      <Nav />
      <main id="top" className="mx-auto max-w-[1100px] px-6 py-24">
        <h1 className="font-display text-ink text-4xl">Nav smoke test</h1>
        <p className="text-body mt-4">Resize the window — nav hides under 768px.</p>
        <div style={{ height: 1200 }} />
        <p id="connect" className="text-terracotta">Connect anchor target.</p>
      </main>
    </>
  );
}
