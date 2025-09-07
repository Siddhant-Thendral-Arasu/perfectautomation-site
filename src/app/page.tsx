/* RSC (React Server Component): below function Home() entirely runs in the server*/
/*navigation bar, logo with text, light grey background, cards, tailwind */
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-300 p-8 font-sans">
      {/* nav */}
      <nav className="flex justify-between items-center mb-8 bg-white px-6 py-4 rounded-xl shadow">
        <div className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt="Perfect Automation Logo"
            width={180}
            height={60}
            priority
          />
          <span className="text-xs font-semibold uppercase bg-amber-200 text-amber-800 px-2 py-1 rounded">
            alpha
          </span>
        </div>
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
          Scalable automation across internal workflows and testing, designed to maximize productivity and minimize costs.
        </p>
        <div className="flex gap-3">
          <a href="/projects" className="inline-block rounded-lg bg-black text-white px-5 py-3 hover:opacity-90 transition">View projects</a>
          <a href="/stack" className="inline-block rounded-lg border border-black px-5 py-3 hover:bg-black hover:text-white transition">See Tech Stack</a>
        </div>
      </section>

      {/* what we do (unchanged) */}
      <section className="mb-10">
        <h3 className="text-2xl mb-4">What we do</h3>
        <div className="grid gap-4 md:grid-cols-3">
          <Card title="Device automation" text="Install, launch, measure apps on real/virtual devices with repeatable flows." />
          <Card title="Synthetic tests" text="Scripted journeys catch regressions before users do." />
          <Card title="Metrics pipelines" text="Latency, stability, and quality signals with clean dashboards." />
        </div>
      </section>

      {/* system architecture teaser */}
      <section className="mb-10">
        <h3 className="text-2xl mb-4">System Architecture</h3>
        <div className="bg-white rounded-2xl shadow overflow-hidden p-6 flex justify-center">
          <Image
            src="/architecture.png"
            alt="Automation Architecture"
            width={600}   // smaller display size
            height={600}  // keeps square aspect
            priority
          />
          <div className="md:flex">            
            <div className="md:w-1/2 p-6">
              <ul className="list-disc pl-5 text-gray-700 space-y-2">
                <li>Servers (master + services) and Slave/Client nodes</li>
                <li>Jobs originate from DB updates, email triggers, schedulers/cron</li>
                <li>RabbitMQ buffers / routes events before processing each job</li>
                <li>Master decides which slave runs the job; Communication via Jenkins</li>
                <li>Slave runs jobs in Jenkins context and reports progress back</li>
                <li>Server state machine tracks lifecycle; retries on transient failures</li>
                <li>Permanent failures → email notifications to monitoring team</li>
              </ul>
              <div className="mt-4 flex gap-3">
                <a href="/projects" className="text-sm rounded-lg bg-black text-white px-4 py-2">See Projects</a>
                <a href="/stack" className="text-sm rounded-lg border border-black px-4 py-2">See Tech Stack</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* quick stats (example) */}
      <section className="mb-10">
        <h3 className="text-2xl mb-4">Quick stats</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Stat label="servers" value="5" />
          <Stat label="Worker nodes" value="15" />
          <Stat label="avg. p95 latency" value="420ms" />
          <Stat label="test plans" value="60+" />
        </div>
      </section>

      {/* reports */}
      <section className="mb-10">
        <h3 className="text-2xl mb-4">reports</h3>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* MOBILE APP TESTING */}
          <article className="bg-white rounded-2xl shadow p-6">
            <header className="flex items-center justify-between mb-4">
              <h4 className="text-xl font-semibold">mobile app testing — latest run</h4>
              <span className="text-xs px-2 py-1 rounded bg-gray-100 border">2025-08-30 • build 1.4.12</span>
            </header>

            {/* KPIs */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
              <Kpi label="plans" value="12" />
              <Kpi label="tests" value="312" />
              <Kpi label="pass" value="296 (94.9%)" />
              <Kpi label="p95 latency" value="420ms" />
            </div>

            {/* Simple bar chart (pass/fail by plan) */}
            <h5 className="text-sm font-medium mb-2">pass / fail by test plan</h5>
            <BarChart
              items={[
                { name: 'login', pass: 26, fail: 0 },
                { name: 'feed', pass: 48, fail: 2 },
                { name: 'search', pass: 42, fail: 1 },
                { name: 'checkout', pass: 28, fail: 3 },
                { name: 'profile', pass: 30, fail: 1 },
              ]}
            />

            {/* Table */}
            <h5 className="text-sm font-medium mt-6 mb-2">detailed summary</h5>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="text-left text-gray-600">
                  <tr>
                    <th className="py-2">plan</th>
                    <th className="py-2">tests</th>
                    <th className="py-2">pass</th>
                    <th className="py-2">fail</th>
                    <th className="py-2">notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  <tr><td className="py-2">login</td><td>26</td><td>26</td><td>0</td><td>—</td></tr>
                  <tr><td className="py-2">feed</td><td>50</td><td>48</td><td>2</td><td>slow images (p95 ↑)</td></tr>
                  <tr><td className="py-2">search</td><td>43</td><td>42</td><td>1</td><td>empty state wording</td></tr>
                  <tr><td className="py-2">checkout</td><td>31</td><td>28</td><td>3</td><td>payment sandbox flake</td></tr>
                  <tr><td className="py-2">profile</td><td>31</td><td>30</td><td>1</td><td>avatar upload retry</td></tr>
                </tbody>
              </table>
            </div>
          </article>

          {/* TRAINING MATERIALS UPLOADER */}
          <article className="bg-white rounded-2xl shadow p-6">
            <header className="flex items-center justify-between mb-4">
              <h4 className="text-xl font-semibold">training materials uploader — weekly</h4>
              <span className="text-xs px-2 py-1 rounded bg-gray-100 border">week 35</span>
            </header>

            {/* KPIs */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
              <Kpi label="requests" value="18" />
              <Kpi label="ready" value="16" />
              <Kpi label="uploaded" value="15" />
              <Kpi label="pending approval" value="3" />
            </div>

            {/* Progress bars per customer */}
            <h5 className="text-sm font-medium mb-2">customer progress</h5>
            <ProgressRow name="Retailer-A" done={100} note="uploaded" />
            <ProgressRow name="Carrier-B" done={80} note="awaiting approval" />
            <ProgressRow name="Distributor-C" done={65} note="pack review" />

            {/* Table */}
            <h5 className="text-sm font-medium mt-6 mb-2">jobs this week</h5>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="text-left text-gray-600">
                  <tr>
                    <th className="py-2">customer</th>
                    <th className="py-2">release</th>
                    <th className="py-2">status</th>
                    <th className="py-2">last update</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  <tr><td className="py-2">Retailer-A</td><td>1.4.12</td><td className="text-green-700">uploaded</td><td>Aug 30</td></tr>
                  <tr><td className="py-2">Carrier-B</td><td>1.4.12</td><td className="text-amber-700">awaiting approval</td><td>Aug 30</td></tr>
                  <tr><td className="py-2">Distributor-C</td><td>1.4.12</td><td className="text-sky-700">pack ready</td><td>Aug 29</td></tr>
                </tbody>
              </table>
            </div>
          </article>
        </div>
      </section>

      <footer id="contact" className="text-sm text-gray-700">© {new Date().getFullYear()} perfect automation</footer>
    </main>
  );
}

function Card({ title, text }: { title: string; text: string }) {
  return (
    <div className="bg-white rounded-xl p-6 shadow">
      <h4 className="text-lg font-semibold mb-2">{title}</h4>
      <p className="text-gray-700">{text}</p>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-white rounded-xl p-6 shadow text-center">
      <div className="text-3xl font-bold mb-1">{value}</div>
      <div className="text-gray-600">{label}</div>
    </div>
  );
}

// helper components

function Kpi({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border bg-white px-4 py-3 text-center">
      <div className="text-2xl font-bold">{value}</div>
      <div className="text-gray-600 text-xs uppercase tracking-wide">{label}</div>
    </div>
  );
}

function BarChart({ items }: { items: { name: string; pass: number; fail: number }[] }) {
  const max = Math.max(...items.map(i => i.pass + i.fail), 1);
  return (
    <div className="space-y-2">
      {items.map(i => {
        const total = i.pass + i.fail;
        const passPct = Math.round((i.pass / total) * 100);
        const failPct = 100 - passPct;
        return (
          <div key={i.name}>
            <div className="flex justify-between text-xs text-gray-600 mb-1">
              <span>{i.name}</span>
              <span>{i.pass}/{total} passed</span>
            </div>
            <div className="h-3 w-full rounded bg-gray-100 border overflow-hidden flex">
              <div
                className="h-full bg-green-600"
                style={{ width: `${(i.pass / max) * 100}%` }}
              />
              <div
                className="h-full bg-red-500"
                style={{ width: `${(i.fail / max) * 100}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

function ProgressRow({ name, done, note }: { name: string; done: number; note?: string }) {
  return (
    <div className="mb-3">
      <div className="flex justify-between text-xs text-gray-600 mb-1">
        <span>{name}</span><span>{done}%</span>
      </div>
      <div className="h-3 w-full rounded bg-gray-100 border overflow-hidden">
        <div className="h-full bg-blue-600" style={{ width: `${done}%` }} />
      </div>
      {note && <div className="text-xs text-gray-600 mt-1">{note}</div>}
    </div>
  );
}



/*navigation bar, logo with text, light gray background, tailwind */
/*import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-300 p-8 font-sans">
      {/* navigation bar }
      <nav className="flex justify-between items-center mb-8">
        {/* logo only (bigger) }
        <Image
          src="/logo.png"
          alt="Perfect Automation Logo"
          width={180}
          height={60}
          priority
        />

        {/* links *
        <ul className="flex space-x-6 text-gray-700">
          <li><a href="#" className="hover:text-black">Home</a></li>
          <li><a href="#" className="hover:text-black">Projects</a></li>
          <li><a href="#" className="hover:text-black">About</a></li>
          <li><a href="#" className="hover:text-black">Contact</a></li>
        </ul>
      </nav>

      {/* hero section }
      <section>
        <h2 className="text-4xl mb-2">Automation that Works</h2>
        <p className="text-gray-600 max-w-[720px]">
          Automation that measures, observes, and improves product quality.
          We build synthetic tests, metrics pipelines, and developer tools.
        </p>
      </section>
    </main>
  );
}*/



/* navigation bar + logo with text, tailwind*/ 
/*import Image from "next/image";

export default function Home() {
  return (
    <main className="p-8 font-sans">
      {/* navigation bar }
      <nav className="flex justify-between items-center mb-8">
        {/* logo only (bigger) }
        <Image
          src="/logo.png"
          alt="Perfect Automation Logo"
          width={180}   // adjust size as needed
          height={60}
          priority
        />

        {/* links }
        <ul className="flex space-x-6 text-gray-700">
          <li><a href="#" className="hover:text-black">Home</a></li>
          <li><a href="#" className="hover:text-black">Projects</a></li>
          <li><a href="#" className="hover:text-black">About</a></li>
          <li><a href="#" className="hover:text-black">Contact</a></li>
        </ul>
      </nav>

      {/* hero section }
      <section>
        <h2 className="text-4xl mb-2">Automation that Works</h2>
        <p className="text-gray-600 max-w-[720px]">
          Automation that measures, observes, and improves product quality.
          We build synthetic tests, metrics pipelines, and developer tools.
        </p>
      </section>
    </main>
  );
}*/




/* navigation bar + logo incorrect, tail wind*/
/*import Image from "next/image";

export default function Home() {
  return (
    <main className="p-8 font-sans">
      {/* navigation bar }
      <nav className="flex justify-between items-center mb-8">
        {/* logo }
        <div className="flex items-center space-x-3">
          <Image
            src="/logo.png"
            alt="Perfect Automation Logo"
            width={40}   // adjust size as needed
            height={40}
          />
          <span className="text-2xl font-bold">Perfect Automation</span>
        </div>

        {/* links }
        <ul className="flex space-x-6 text-gray-700">
          <li><a href="#" className="hover:text-black">Home</a></li>
          <li><a href="#" className="hover:text-black">Projects</a></li>
          <li><a href="#" className="hover:text-black">About</a></li>
          <li><a href="#" className="hover:text-black">Contact</a></li>
        </ul>
      </nav>

      {/* hero section }
      <section>
        <h2 className="text-4xl mb-2">Automation that Works</h2>
        <p className="text-gray-600 max-w-[720px]">
          Automation that measures, observes, and improves product quality.
          We build synthetic tests, metrics pipelines, and developer tools.
        </p>
      </section>
    </main>
  );
}*/


/*Add navigation bar, tailwind */
/*export default function Home() {
  return (
    <main className="p-8 font-sans">
      {/* navigation bar }
      <nav className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">Perfect Automation</h1>
        <ul className="flex space-x-6 text-gray-700">
          <li><a href="#" className="hover:text-black">Home</a></li>
          <li><a href="#" className="hover:text-black">Projects</a></li>
          <li><a href="#" className="hover:text-black">About</a></li>
          <li><a href="#" className="hover:text-black">Contact</a></li>
        </ul>
      </nav>

      {/* hero section }
      <section>
        <h2 className="text-4xl mb-2">Automation that Works</h2>
        <p className="text-gray-600 max-w-[720px]">
          Automation that measures, observes, and improves product quality.
          We build synthetic tests, metrics pipelines, and developer tools.
        </p>
      </section>
    </main>
  );
}*/


/*Tail wind CSS*/
/*export default function Home() {
  return (
    <main className="p-8 font-sans leading-snug">
      <h1 className="text-4xl mb-2">Perfect Automation</h1>
      <p className="text-gray-600 max-w-[720px]">
        Automation that measures, observes, and improves product quality. We build
        synthetic tests, metrics pipelines, and developer tools.
      </p>
    </main>
  );
}*/



/* non tail wind */
/*export default function Home() {
  return (
    <main
      style={{
        padding: '2rem',
        fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif',
        lineHeight: 1.4,
      }}
    >
      <h1 style={{ fontSize: '2.25rem', marginBottom: '0.5rem' }}>
        Perfect Automation
      </h1>
      <p style={{ color: '#555', maxWidth: 720 }}>
        Automation that measures, observes, and improves product quality. 
        We build synthetic tests, metrics pipelines, and developer tools.
      </p>
    </main>
  );
}
*/

/*import Image from "next/image";

export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={180}
          height={38}
          priority
        />
        <ol className="font-mono list-inside list-decimal text-sm/6 text-center sm:text-left">
          <li className="mb-2 tracking-[-.01em]">
            Get started by editing{" "}
            <code className="bg-black/[.05] dark:bg-white/[.06] font-mono font-semibold px-1 py-0.5 rounded">
              src/app/page.tsx
            </code>
            .
          </li>
          <li className="tracking-[-.01em]">
            Save and see your changes instantly.
          </li>
        </ol>

        <div className="flex gap-4 items-center flex-col sm:flex-row">
          <a
            className="rounded-full border border-solid border-transparent transition-colors flex items-center justify-center bg-foreground text-background gap-2 hover:bg-[#383838] dark:hover:bg-[#ccc] font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 sm:w-auto"
            href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              className="dark:invert"
              src="/vercel.svg"
              alt="Vercel logomark"
              width={20}
              height={20}
            />
            Deploy now
          </a>
          <a
            className="rounded-full border border-solid border-black/[.08] dark:border-white/[.145] transition-colors flex items-center justify-center hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a] hover:border-transparent font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 w-full sm:w-auto md:w-[158px]"
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            Read our docs
          </a>
        </div>
      </main>
      <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center">
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/file.svg"
            alt="File icon"
            width={16}
            height={16}
          />
          Learn
        </a>
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/window.svg"
            alt="Window icon"
            width={16}
            height={16}
          />
          Examples
        </a>
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://nextjs.org?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/globe.svg"
            alt="Globe icon"
            width={16}
            height={16}
          />
          Go to nextjs.org →
        </a>
      </footer>
    </div>
  );
}*/
