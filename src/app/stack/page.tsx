import Link from "next/link";

export default function StackPage() {
  const stack = [
    { group: "Orchestration", items: [
      "Master/Server: job intake (DB updates, email triggers, cron)",
      "RabbitMQ: event buffering, routing, backpressure",
      "State machine: job lifecycle (queued → running → retry → success/fail)",
      "Retries: transient failure handling with backoff",
      "Notifications: email service for permanent failures",
    ]},
    { group: "Execution", items: [
      "Jenkins (master ↔ slaves): dispatch, logs, artifacts",
      "Slave PCs (~14): scheduler context runs jobs; progress reports back",
    ]},
    { group: "Testing projects", items: [
      "Playwright/Appium: mobile functional tests (scoped test plans)",
      "Metrics capture: cold/warm start, frame pacing, API RTT",
    ]},
    { group: "Data & Config", items: [
      "Database (e.g., Postgres/MySQL): job queue + status",
      "Config: per-plan scope (devices, envs, data) as code",
    ]},
    { group: "Observability", items: [
      "Logs & traces: Jenkins + exporters",
      "Dashboards/alerts: (Grafana/Prometheus optional)",
    ]},
    { group: "Infra", items: [
      "Docker / Kubernetes for scaling servers and workers",
    ]},
  ];

  return (
    <main className="min-h-screen bg-gray-300 p-8 font-sans">
      <div className="max-w-5xl mx-auto">
        <header className="flex items-center justify-between mb-8">
          <Link href="/" className="text-sm text-gray-700 hover:underline">← back to home</Link>
          <h1 className="text-3xl font-bold">tech stack</h1>
          <div />
        </header>

        <section className="grid gap-4 md:grid-cols-2">
          {stack.map((s) => (
            <div key={s.group} className="bg-white rounded-2xl shadow p-6">
              <h2 className="text-xl font-semibold mb-3">{s.group}</h2>
              <ul className="list-disc pl-5 text-gray-700 space-y-1">
                {s.items.map((i) => <li key={i}>{i}</li>)}
              </ul>
            </div>
          ))}
        </section>

        {/* job flow illustration */}
        <section className="mt-10 bg-white rounded-2xl shadow p-6">
          <h2 className="text-xl font-semibold mb-3">Job Flow (end-to-end)</h2>
          <ol className="list-decimal pl-5 text-gray-700 space-y-1">
            <li>DB/email/cron raises a job request on the server.</li>
            <li>Server pushes an event into RabbitMQ.</li>
            <li>Master pulls from queue, decides target slave (capacity/affinity).</li>
            <li>Master triggers job on slave via Jenkins.</li>
            <li>Slave runs in scheduler context; reports progress / artifacts.</li>
            <li>Server state machine updates status; applies retries if needed.</li>
            <li>On permanent failure, email notifier alerts monitoring team.</li>
          </ol>
        </section>
      </div>
    </main>
  );
}
