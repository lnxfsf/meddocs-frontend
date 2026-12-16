import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";

const features = [
  {
    number: "01",
    title: "Bring it all together",
    description:
      "Keep lab results, visit notes, and reports organized in one easy-to-find workspace.",
    icon: "▤",
    color: "bg-sky-50 text-sky-700",
  },
  {
    number: "02",
    title: "Get the key details",
    description:
      "AI helps turn lengthy documents into clear summaries and useful takeaways.",
    icon: "✦",
    color: "bg-violet-50 text-violet-700",
  },
  {
    number: "03",
    title: "Ask better questions",
    description:
      "Chat with your uploaded records to quickly find the information you need.",
    icon: "◉",
    color: "bg-emerald-50 text-emerald-700",
  },
];

export default async function LandingPage() {
  const user = await getCurrentUser();

  if (user) {
    redirect("/dashboard");
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#f7f9fc] text-slate-950">
      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
        <Link href="/" className="flex items-center gap-3" aria-label="MedDocs AI home">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-700 text-lg font-bold text-white shadow-lg shadow-blue-900/15">
            M
          </span>
          <span className="text-lg font-bold tracking-tight text-slate-900">
            MedDocs <span className="text-blue-700">AI</span>
          </span>
        </Link>

        <nav className="flex items-center gap-3" aria-label="Main navigation">
          <Link
            href="/login"
            className="rounded-full px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-white hover:text-blue-700"
          >
            Sign in
          </Link>
          <Link
            href="/register"
            className="rounded-full bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-900/15 transition hover:-translate-y-0.5 hover:bg-blue-800"
          >
            Get started
          </Link>
        </nav>
      </header>

      <section className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 pb-20 pt-10 md:pb-28 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10 lg:px-10 lg:pt-14">
        <div className="relative z-10 max-w-2xl">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-4 py-2 text-sm font-medium text-blue-800 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-500 ring-4 ring-emerald-100" />
            A clearer view of your health records
          </div>
          <h1 className="text-5xl font-semibold leading-[1.07] tracking-[-0.045em] text-slate-950 sm:text-6xl lg:text-[4.25rem]">
            Your medical documents,{" "}
            <span className="text-blue-700">finally in focus.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600">
            Make your health information easier to manage. Bring your records
            together, understand the details, and find answers without digging
            through paperwork.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/register"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-700 px-7 py-4 text-base font-semibold text-white shadow-xl shadow-blue-900/20 transition hover:-translate-y-0.5 hover:bg-blue-800"
            >
              Create your workspace
              <span aria-hidden="true">→</span>
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-7 py-4 text-base font-semibold text-slate-700 transition hover:border-blue-200 hover:text-blue-700"
            >
              Sign in
            </Link>
          </div>
          <div className="mt-8 flex items-center gap-3 text-sm text-slate-500">
            <span className="flex -space-x-2" aria-hidden="true">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#f7f9fc] bg-blue-100 text-xs font-bold text-blue-700">
                D
              </span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#f7f9fc] bg-emerald-100 text-xs font-bold text-emerald-700">
                R
              </span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#f7f9fc] bg-violet-100 text-xs font-bold text-violet-700">
                +
              </span>
            </span>
            <span>One organized place for the details that matter.</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[620px] lg:ml-auto">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-200/50 blur-3xl" />
          <div className="absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-emerald-100/80 blur-3xl" />
          <div className="relative rounded-[2rem] border border-white/80 bg-gradient-to-br from-blue-100 via-white to-emerald-50 p-3 shadow-[0_35px_100px_-35px_rgba(30,64,175,0.35)] sm:p-5">
            <div className="overflow-hidden rounded-[1.45rem] border border-slate-200/80 bg-white shadow-2xl shadow-slate-900/10">
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-7">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-700 text-sm font-bold text-white">
                    M
                  </span>
                  <span className="text-sm font-bold text-slate-800">My workspace</span>
                </div>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-700">
                  All records in one place
                </span>
              </div>
              <div className="grid gap-5 p-5 sm:grid-cols-[1.05fr_0.95fr] sm:p-7">
                <div>
                  <div className="mb-5">
                    <p className="text-xs font-medium text-slate-400">YOUR LIBRARY</p>
                    <h2 className="mt-1 text-xl font-semibold tracking-tight text-slate-900">
                      Recent documents
                    </h2>
                  </div>
                  <div className="space-y-3">
                    {[
                      ["Lab results", "Blood panel · May 14", "PDF", "bg-sky-50 text-sky-700"],
                      ["Visit summary", "Primary care · May 08", "AI ready", "bg-emerald-50 text-emerald-700"],
                      ["Imaging report", "Radiology · Apr 29", "PDF", "bg-violet-50 text-violet-700"],
                    ].map(([title, detail, status, statusColor]) => (
                      <div
                        key={title}
                        className="flex items-center gap-3 rounded-xl border border-slate-100 p-3"
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-50 text-lg text-blue-700">
                          ▤
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-semibold text-slate-800">
                            {title}
                          </span>
                          <span className="mt-0.5 block truncate text-xs text-slate-400">
                            {detail}
                          </span>
                        </span>
                        <span className={`shrink-0 rounded-full px-2 py-1 text-[10px] font-semibold ${statusColor}`}>
                          {status}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-5 rounded-xl border border-dashed border-blue-200 bg-blue-50/60 px-4 py-3.5 text-center">
                    <span className="text-sm font-semibold text-blue-700">
                      + Add a document
                    </span>
                  </div>
                </div>

                <div className="rounded-2xl bg-slate-950 p-5 text-white sm:p-6">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-blue-200">
                    <span className="text-base text-cyan-300">✦</span>
                    AI document insight
                  </div>
                  <p className="mt-5 text-lg font-medium leading-7">
                    “Your latest results are ready to explore.”
                  </p>
                  <div className="my-5 h-px bg-white/10" />
                  <p className="text-xs font-medium text-slate-400">QUICK SUMMARY</p>
                  <div className="mt-3 space-y-3">
                    <div className="flex gap-2.5 text-sm leading-5 text-slate-300">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300" />
                      Key values gathered in one view
                    </div>
                    <div className="flex gap-2.5 text-sm leading-5 text-slate-300">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300" />
                      Ask questions about your records
                    </div>
                    <div className="flex gap-2.5 text-sm leading-5 text-slate-300">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300" />
                      Find important details faster
                    </div>
                  </div>
                  <div className="mt-6 flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3.5 py-3 text-xs text-slate-400">
                    <span>Ask about this document...</span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-600 text-white">
                      ↑
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-slate-100 px-5 py-3.5 text-xs text-slate-400 sm:px-7">
                <span>Documents, summaries, and conversations</span>
                <span className="font-medium text-blue-700">Your health, better organized</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200/80 bg-white/70">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
              A simpler way to stay informed
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              From paperwork to perspective.
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Spend less time searching through files and more time understanding
              the information you already have.
            </p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {features.map((feature) => (
              <article
                key={feature.number}
                className="rounded-2xl border border-slate-200/80 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-900/5"
              >
                <div className="flex items-center justify-between">
                  <span className={`flex h-12 w-12 items-center justify-center rounded-xl text-xl ${feature.color}`}>
                    {feature.icon}
                  </span>
                  <span className="text-xs font-semibold tracking-widest text-slate-300">
                    {feature.number}
                  </span>
                </div>
                <h3 className="mt-6 text-lg font-semibold text-slate-900">{feature.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between lg:px-10">
        <p className="font-semibold text-slate-700">MedDocs AI</p>
        <p>AI-generated information is for organization and education, not a substitute for professional medical advice.</p>
        <Link href="/login" className="font-semibold text-blue-700 hover:text-blue-800">
          Sign in
        </Link>
      </footer>
    </main>
  );
}
