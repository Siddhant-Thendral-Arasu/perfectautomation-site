import Image from "next/image";
import Link from "next/link";

type Project = {
  title: string;
  blurb: string;
  href: string;
  img: string;
  tags: string[];
  details?: string[];
};

const projects: Project[] = [  
  {
    title: "Mobile Application Testing / Deployment",
    blurb:
      "End-to-end test automation pipeline for mobile devices, including job dispatch, execution, issue tracking, and regression validation — enabling CI/CD across production branches.",
    href: "#",
    img: "/application-testing.png",
    tags: ["Playwright/Appium", "Functional Tests", "Metrics", "Selenium", "REST API", "Cucumber", "CI/CD", "Android"],
    details: [
      "Job requests originate from database updates with device timelines and test scopes.",
      "Server tracks connected devices via ADD (Automatic Device Detection) — slaves send heartbeat every 5 minutes",
      "Server dispatches jobs to the correct slave node; slave executes test plan and reports pass/fail",
      "Server dashboard portal logs all jobs/results; users can view history anytime.",
      "On failure, system creates JIRA issues with title, description, and logs.",
      "When developers resolve issues, system detects CL# and SW release with fix → reruns failed tests.",
      "Reruns occur for every failed test until all pass (continuous integration style).",
      "Weekly cron jobs validate CLs across multiple form factor devices before merging to production branches.",
      "Forms a CI/CD pipeline covering test, regression runs, and deployment to production."
    ],
  },
  {
  title: "Training Materials Uploader",
  blurb:
    "Automates preparing and publishing customer-facing training packs for every maintenance release, with approvals and change control.",
  href: "#",
  img: "/training-material-upload.png",
  tags: ["Release Enablement", "Approvals", "Portal Uploads"],
  details: [
    "Customers create job requests via email or DB updates (change/delete supported while in progress).",
    "Server dispatches request to a slave node; slave prepares training packs: release notes, user tips, device-specific docs, media.",
    "System notifies customers when materials are ready for review (data-readiness notification).",
    "Customers confirm upload via email/DB signal; confirmation acts as an approval gate.",
    "Upon approval, system uploads to the correct customer portals and sends a final completion/links notification.",
  ],
}

];

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-gray-300 p-8 font-sans">
      <div className="max-w-6xl mx-auto">
        <header className="flex items-center justify-between mb-8">
          <Link href="/" className="text-sm text-gray-700 hover:underline">← back to home</Link>
          <h1 className="text-3xl font-bold">Projects</h1>
          <div />
        </header>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p) => (
            <article key={p.title} className="bg-white rounded-2xl shadow overflow-hidden">
              <div className="flex justify-center p-4">
                <div className="relative w-[800px] aspect-[4/3]">
                    <Image
                        src={p.img}
                        alt={p.title}
                        width={800}   // smaller size
                        height={0}
                        style={{ height: "auto" }}
                        priority
                    />
                </div>
              </div>
              <div className="p-5">
                <h2 className="text-xl font-semibold mb-1">{p.title}</h2>
                <p className="text-gray-700 mb-3">{p.blurb}</p>

                {p.details && (
                  <ul className="list-disc pl-5 text-gray-700 space-y-1 mb-4">
                    {p.details.map((d) => <li key={d}>{d}</li>)}
                  </ul>
                )}

                <div className="flex flex-wrap gap-2 mb-4">
                  {p.tags.map((t) => (
                    <span key={t} className="text-xs bg-gray-100 px-2 py-1 rounded-md border">
                      {t}
                    </span>
                  ))}
                </div>                
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}