import React from "react";

const HERO_STATS = [
  { label: "Times Saved", value: "62%" },
  { label: "Frame Accuracy", value: "97.1%" },
  { label: "Team Aligned", value: "47" },
];

const CAPABILITIES = [
  {
    title: "Dynamic Grading",
    description:
      "Adaptive color intelligence keeps shots consistent across every scene without manual tweaks.",
  },
  {
    title: "Artifact Cleanup",
    description:
      "Natural repair removes noise, glare and motion blur while preserving crisp details.",
  },
  {
    title: "Asset Refinement",
    description:
      "Bulk‐polish hundreds of deliverables with policy‐aware templates your leads can trust.",
  },
];

export default function App() {
  return (
    <main className="min-h-screen bg-[#0F172A] text-white">

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(37,99,235,0.25),rgba(15,23,42,0.9))]"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-6xl flex flex-col gap-12 px-6 pb-16 pt-20 sm:px-8 lg:flex-row lg:items-center lg:gap-16 lg:pb-24 lg:pt-28">
          <div className="max-w-xl space-y-8">

            {/* Badge */}
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1 text-sm font-medium tracking-wide uppercase backdrop-blur">
              AURORA — Real-Time Autonomous Post-Production
            </span>

            {/* Heading */}
            <h1 className="text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
              AI-driven post-production that transforms raw video into studio-grade output
            </h1>

            {/* Subtext */}
            <p className="text-lg text-white/70 lg:text-xl">
              Aurora analyzes every frame, removes artifacts, and matches your creative
              DNA to ship studio-quality content at scale — without burning out editors.
            </p>

            {/* Stats */}
            <dl className="grid gap-4 sm:grid-cols-3">
              {HERO_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-6 backdrop-blur"
                >
                  <dt className="text-sm text-white/60">{stat.label}</dt>
                  <dd className="mt-1 text-2xl font-semibold">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* AI Orchestrator Card */}
      <div className="mx-auto max-w-3xl px-6 py-16">
        <div className="relative mx-auto max-w-xl rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_25px_50px_rgba(15,23,42,0.45)] backdrop-blur">
          <div className="absolute -top-4 left-8 inline-flex items-center gap-2 rounded-full bg-emerald-400/20 px-4 py-1 text-xs font-semibold text-emerald-200">
            Live run: Skyline campaign
          </div>

          <div className="space-y-6">
            {/* Header */}
            <header className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold">AI orchestrator</h2>
                <p className="text-sm text-white/60">sequences actively refining</p>
              </div>
              <button className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:border-white/40 hover:bg-white/20">
                Pause run
              </button>
            </header>

            {/* Sequence Card */}
            <div className="rounded-2xl bg-[#0B1220] p-4">
              <div className="flex items-center justify-between text-xs text-white/50">
                <span>Sequence 02 · 4K</span>
                <span>ETA: 02:14</span>
              </div>

              {/* Bars */}
              <div className="mt-3 h-40 rounded-xl bg-gradient-to-br from-blue-500/30 to-cyan-400/10">
                <div className="flex h-full items-end gap-2 px-3 pb-3">
                  {[40, 55, 80, 64, 72, 95].map((height, index) => (
                    <span
                      key={index}
                      className="flex-1 rounded-full bg-cyan-300/70"
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>
              </div>

              {/* Stats */}
              <div className="grid gap-3 text-sm text-white/70 sm:grid-cols-2 mt-4">
                <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <p className="text-xs uppercase tracking-wide text-white/50">
                    Color drift
                  </p>
                  <p className="mt-2 text-lg font-semibold text-white">-8.4%</p>
                  <p className="text-xs text-emerald-200">Stabilized vs. last cut</p>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <p className="text-xs uppercase tracking-wide text-white/50">
                    Noise artifacts
                  </p>
                  <p className="mt-2 text-lg font-semibold text-white">0.4%</p>
                  <p className="text-xs text-emerald-200">Auto suppressed</p>
                </div>
              </div>

              {/* Queue */}
              <div className="rounded-xl border border-white/10 bg-white/5 p-4 mt-4">
                <p className="text-xs uppercase tracking-wide text-white/50">Queue</p>
                <ul className="mt-2 space-y-1 text-white/70">
                  <li>• Apply Skyline preset to rooftop shots</li>
                  <li>• Flag duplicate lowers for review</li>
                  <li>• TODO: Hook to YouWare for real notes</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Capabilities Section */}
      <section className="bg-[#0B1220] py-20">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[2fr_3fr] lg:items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-semibold sm:text-4xl">
                Keep every brand on tempo, no matter volume.
              </h2>

              <p className="text-white/70">
                Route footage into a single console where policy templates, creative
                guardrails, and final delivery sync across your entire workflow.
              </p>

              <dl className="grid gap-4 sm:grid-cols-2">
                {CAPABILITIES.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur"
                  >
                    <dt className="text-sm font-semibold">{item.title}</dt>
                    <dd className="mt-3 text-sm text-white/70">{item.description}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Production Pulse */}
      <div className="mx-auto max-w-5xl px-6 py-20">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">
          <div className="flex flex-wrap justify-between gap-4">
            <h3 className="text-xl font-semibold">Production pulse</h3>
            <span className="rounded-full bg-emerald-400/20 px-3 py-1 text-xs font-semibold text-emerald-200">
              Auto-synced
            </span>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div>
              <p className="text-sm text-white/60">Weekly launch rate</p>
              <p className="mt-2 text-3xl font-semibold text-white">+18%</p>
            </div>

            <div>
              <p className="text-sm text-white/60">Average correction time</p>
              <p className="mt-2 text-3xl font-semibold text-white">-32%</p>
            </div>
          </div>
        </div>
      </div>

    </main>
  );
}

