import { Button } from "@/components/ui/Button";
import { Divider } from "@/components/Divider";

export default function Page() {
  return (
    <main className="mx-auto max-w-[1100px] px-6 py-24">
      <h1 className="font-display text-ink text-3xl font-semibold">
        Primitives smoke test
      </h1>
      <div className="mt-6 flex gap-3">
        <Button href="#connect" variant="primary">
          Primary
        </Button>
        <Button href="mailto:test@example.com" variant="ghost">
          Ghost
        </Button>
      </div>
      <Divider />
      <p className="font-body text-body">Below the divider.</p>
    </main>
  );
}
