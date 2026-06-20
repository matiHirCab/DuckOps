import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-[#f7f7f2] text-[#1d1d1a]">
      <section className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-between px-6 py-8 sm:px-10 lg:px-12">
        <header className="flex items-center justify-between border-b border-[#d8d2c2] pb-5">
          <div className="font-mono text-sm font-semibold uppercase tracking-[0.18em] text-[#6b624d]">
            DuckOps
          </div>
          <Link
            href="/debug"
            className="rounded-md border border-[#1d1d1a] px-4 py-2 text-sm font-semibold transition hover:bg-[#1d1d1a] hover:text-[#f7f7f2] focus:outline-2 focus:outline-offset-2"
          >
            Start debugging
          </Link>
        </header>

        <div className="grid gap-12 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
          <div className="max-w-3xl">
            <p className="mb-5 font-mono text-sm uppercase tracking-[0.2em] text-[#8a6b16]">
              Structured rubber duck debugging
            </p>
            <h1 className="text-5xl font-semibold leading-[1.02] tracking-normal text-[#161611] sm:text-7xl">
              DuckOps
            </h1>
            <p className="mt-6 max-w-2xl text-2xl leading-9 text-[#3d392f]">
              Debug smarter. Explain it to the duck.
            </p>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-[#5d5647]">
              DuckOps helps developers debug problems by asking the right
              questions before jumping to answers.
            </p>
            <Link
              href="/debug"
              className="mt-9 inline-flex rounded-md bg-[#d99b16] px-5 py-3 text-sm font-bold text-[#1d1d1a] shadow-[0_8px_0_#1d1d1a] transition hover:translate-y-0.5 hover:shadow-[0_6px_0_#1d1d1a] focus:outline-2 focus:outline-offset-4"
            >
              Start debugging
            </Link>
          </div>

          <div className="border border-[#1d1d1a] bg-[#fffdf4] p-4 shadow-[12px_12px_0_#d99b16]">
            <div className="border-b border-[#d8d2c2] pb-3 font-mono text-xs uppercase tracking-[0.18em] text-[#6b624d]">
              Session trace
            </div>
            <div className="space-y-4 pt-5">
              {[
                "What changed right before this started?",
                "What exact error do you see?",
                "What have you already tried?",
              ].map((line) => (
                <div
                  key={line}
                  className="border-l-4 border-[#d99b16] bg-[#f7f1dd] px-4 py-3 text-sm text-[#3d392f]"
                >
                  {line}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
