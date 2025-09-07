import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-400 p-8 font-sans">
      {/* nav */}
      <nav className="flex justify-between items-center mb-8 bg-white px-6 py-4 rounded-xl shadow">
        <Image
          src="/logo.png"
          alt="Perfect Automation Logo"
          width={180}
          height={60}
          priority
        />
        <ul className="flex space-x-6 text-gray-700">
          <li><a href="/" className="hover:text-black">Home</a></li>
          <li><a href="/projects" className="hover:text-black">Projects</a></li>
          <li><a href="/stack" className="hover:text-black">Tech Stack</a></li>
          <li><a href="#contact" className="hover:text-black">Contact</a></li>
        </ul>
      </nav>

      {/* hero + ctas */}
      <section className="bg-white rounded-2xl p-8 shadow mb-10">
        <h2 className="text-4xl mb-3">Automation that works</h2>
        <p className="text-gray-700 max-w-[720px] mb-6">
          measure, observe, and improve product quality using synthetic tests,
          metrics pipelines, and developer tools.
        </p>
        <div className="flex gap-3">
          <a
            href="/projects"
            className="inline-block rounded-lg bg-black text-white px-5 py-3 hover:opacity-90 transition"
          >
            View projects
          </a>
          <a
            href="/stack"
            className="inline-block rounded-lg border border-black px-5 py-3 hover:bg-black hover:text-white transition"
          >
            See tech stack
          </a>
        </div>
      </section>

      {/* what we do (3 cards) */}
      <section className="mb-10">
        <h3 className="text-2xl mb-4">what we do</h3>
        <div className="grid gap-4 md:grid-cols-3">
          <div className="bg-white rounded-xl p-6 shadow">
            <h4 className="text-lg font-semibold mb-2">device automation</h4>
            <p className="text-gray-700">
              reliable flows for installing, launching, and measuring apps on real or virtual devices.
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow">
            <h4 className="text-lg font-semibold mb-2">synthetic tests</h4>
            <p className="text-gray-700">
              scripted journeys that simulate users to catch regressions before production.
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow">
            <h4 className="text-lg font-semibold mb-2">metrics pipelines</h4>
            <p className="text-gray-700">
              capture latency, stability, and quality signals with clean dashboards and alerts.
            </p>
          </div>
        </div>
      </section>

      {/* featured project */}
      <section id="projects" className="mb-10">
        <h3 className="text-2xl mb-4">featured project</h3>
        <div className="bg-white rounded-2xl shadow overflow-hidden">
          <div className="md:flex">
            <div className="md:w-1/2 relative aspect-[16/9]">
              {/* placeholder image — replace /latency.png later */}
              <Image
                src="/latency.png"
                alt="mobile app latency profiler"
                fill
                className="object-cover"
              />
            </div>
            <div className="md:w-1/2 p-6">
              <h4 className="text-xl font-semibold mb-2">mobile app latency profiler</h4>
              <p className="text-gray-700 mb-4">
                scripted login → feed scroll → detail navigation; measures cold/warm start,
                frame pacing, and api round-trip with exportable traces.
              </p>
              <a
                href="#"
                className="inline-block rounded-lg bg-black text-white px-5 py-3 hover:opacity-90 transition"
              >
                View case study
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* quick stats */}
      <section className="mb-10">
        <h3 className="text-2xl mb-4">quick stats</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label="test runs" value="12,480" />
          <StatCard label="devices" value="38" />
          <StatCard label="scenarios" value="112" />
          <StatCard label="avg. p95 latency" value="420ms" />
        </div>
      </section>

      {/* tech stack anchor target */}
      <section id="stack" className="bg-white rounded-2xl p-6 shadow mb-10">
        <h3 className="text-2xl mb-3">Tech stack (preview)</h3>
        <p className="text-gray-700">
          next.js, tailwind, playwright/appium, python workers, prometheus/grafana.
        </p>
      </section>

      {/* footer / contact */}
      <footer id="contact" className="text-sm text-gray-700">
        © {new Date().getFullYear()} Perfect Automation
      </footer>
    </main>
  );
}

/* tiny stat card component inline for simplicity */
function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-white rounded-xl p-6 shadow text-center">
      <div className="text-3xl font-bold mb-1">{value}</div>
      <div className="text-gray-600">{label}</div>
    </div>
  );
}

app/projects

// app/projects/page.tsx
import Image from "next/image";

type Project = {
  title: string;
  blurb: string;
  href: string;
  img: string; // path in /public
  tags: string[];
};

const projects: Project[] = [
  {
    title: "Mobile App Latency Profiler",
    blurb: "Scripted journeys that measure cold/warm start, frame pacing, API RTT; export traces.",
    href: "#",
    img: "/latency.png", // put a placeholder image in /public
    tags: ["playwright/appium", "metrics", "trace"],
  },
  {
    title: "Synthetic Checkout Flow",
    blurb: "End-to-end cart → payment flow; detects regressions before users do.",
    href: "#",
    img: "/checkout.png",
    tags: ["synthetic", "e2e", "alerts"],
  },
  {
    title: "Crash/ANR Sentinel",
    blurb: "Watches stability KPIs and raises alerts with minimal noise.",
    href: "#",
    img: "/stability.png",
    tags: ["stability", "prometheus", "grafana"],
  },
];

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-gray-300 p-8 font-sans">
      <div className="max-w-6xl mx-auto">
        <header className="flex items-center justify-between mb-8">
          <a href="/" className="text-sm text-gray-700 hover:underline">← back to home</a>
          <h1 className="text-3xl font-bold">projects</h1>
          <div />
        </header>

        <div className="grid gap-6 md:grid-cols-3">
          {projects.map((p) => (
            <article key={p.title} className="bg-white rounded-2xl shadow overflow-hidden">
              <div className="relative aspect-[16/9]">
                <Image src={p.img} alt={p.title} fill className="object-cover" />
              </div>
              <div className="p-5">
                <h2 className="text-xl font-semibold mb-1">{p.title}</h2>
                <p className="text-gray-700 mb-3">{p.blurb}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {p.tags.map((t) => (
                    <span key={t} className="text-xs bg-gray-100 px-2 py-1 rounded-md border">
                      {t}
                    </span>
                  ))}
                </div>
                <a href={p.href} className="inline-block text-sm px-4 py-2 rounded-lg bg-black text-white hover:opacity-90">
                  view details
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}


stack

// app/stack/page.tsx
export default function StackPage() {
  const stack = [
    { group: "frontend", items: ["Next.js", "TypeScript", "TailwindCSS"] },
    { group: "automation", items: ["Playwright", "Appium"] },
    { group: "backend/workers", items: ["Python", "FastAPI (optional)", "Celery/RQ"] },
    { group: "metrics/observability", items: ["Prometheus", "Grafana"] },
    { group: "infra (later)", items: ["Docker", "Kubernetes (optional)"] },
  ];

  return (
    <main className="min-h-screen bg-gray-300 p-8 font-sans">
      <div className="max-w-5xl mx-auto">
        <header className="flex items-center justify-between mb-8">
          <a href="/" className="text-sm text-gray-700 hover:underline">← back to home</a>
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
      </div>
    </main>
  );
}



import Image from "next/image";

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-gray-300 p-8 font-sans">
      <div className="max-w-6xl mx-auto">
        <header className="flex items-center justify-between mb-8">
          <a href="/" className="text-sm text-gray-700 hover:underline">← back to home</a>
          <h1 className="text-3xl font-bold">Projects</h1>
          <div />
        </header>

        <article className="bg-white rounded-2xl shadow overflow-hidden">
          {/* diagram */}
          <div className="flex justify-center p-6">
            <Image
              src="/mobile-app-test.png"   // new PNG goes here
              alt="Mobile Application Testing Workflow"
              width={600}
              height={400}
              priority
            />
          </div>

          {/* details */}
          <div className="p-6">
            <h2 className="text-2xl font-semibold mb-3">Mobile Application Testing</h2>
            <p className="text-gray-700 mb-4">
              End-to-end test automation pipeline for mobile devices, including job dispatch,
              execution, issue tracking, and regression validation — enabling CI/CD across
              production branches.
            </p>

            <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
              <li>Job requests originate from database updates with device timelines and test scopes.</li>
              <li>Server tracks connected devices via ADD (Automatic Device Detection) — slaves send heartbeat every 5 minutes.</li>
              <li>Server dispatches jobs to the correct slave node; slave executes test plan and reports pass/fail.</li>
              <li>Server dashboard portal logs all jobs/results; users can view history anytime.</li>
              <li>On failure, system creates JIRA issues with title, description, and logs.</li>
              <li>When developers resolve issues, system detects CL# and SW release with fix → reruns failed tests.</li>
              <li>Reruns occur for every failed test until all pass (continuous integration style).</li>
              <li>Weekly cron jobs validate CLs across multiple form factor devices before merging to production branches.</li>
              <li>Forms a CI/CD pipeline covering test, regression runs, and deployment to production.</li>
            </ul>

            <div className="flex flex-wrap gap-2">
              <span className="text-xs bg-gray-100 px-2 py-1 rounded-md border">ADD protocol</span>
              <span className="text-xs bg-gray-100 px-2 py-1 rounded-md border">JIRA Integration</span>
              <span className="text-xs bg-gray-100 px-2 py-1 rounded-md border">CI/CD</span>
              <span className="text-xs bg-gray-100 px-2 py-1 rounded-md border">Regression</span>
            </div>
          </div>
        </article>
      </div>
    </main>
  );
}

