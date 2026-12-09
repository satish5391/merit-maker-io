import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { ArrowRight, BookOpenCheck, Clock3, FileText, MonitorCheck, Scale } from "lucide-react";

const faqs = [
  {
    question: "What is the JKSSB MTS and Class-IV exam pattern for 2026?",
    answer:
      "The written examination is a 100-question, 100-mark paper conducted over 2 hours. It covers Basic Mathematics, Basic Reasoning, Basic English, and General Awareness & Basic Science.",
  },
  {
    question: "Is there negative marking in the JKSSB MTS exam?",
    answer:
      "Yes. A penalty of 0.25 marks is deducted for each incorrect answer, so attempt questions carefully and prioritize accuracy.",
  },
  {
    question: "What is the maximum qualification rule for JKSSB MTS and Class-IV?",
    answer:
      "The eligibility notice sets a maximum qualification of 10+2 for these posts. Check the official JKSSB advertisement for the full eligibility requirements and applicable conditions.",
  },
  {
    question: "Does the JKSSB MTS selection process include a physical test?",
    answer:
      "The selection process for these posts is based on the written examination and document verification; there is no physical efficiency or physical standard test.",
  },
  {
    question: "Can I access JKSSB MTS mock tests for free?",
    answer:
      "Yes. Start with the free mock tests on Rankdon to practise the exam pattern, review solutions, and track your performance.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.rankdon.in/" },
    {
      "@type": "ListItem",
      position: 2,
      name: "JKSSB MTS & Class-IV Mock Test",
      item: "https://www.rankdon.in/jkssb-mts-class-iv-mock-test",
    },
  ],
};

const buttonClass =
  "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold transition focus:outline-none focus:ring-2 focus:ring-offset-2";

const examPattern = [
  ["Basic Mathematics", "20", "20"],
  ["Basic Reasoning", "20", "20"],
  ["Basic English", "20", "20"],
  ["General Awareness & Basic Science", "40", "40"],
  ["Total", "100", "100"],
];

export const Route = createFileRoute("/jkssb-mts-class-iv-mock-test")({
  component: JkssbMtsClassIvMockTestPage,
  head: () => ({
    meta: [
      { title: "JKSSB MTS & Class 4 Mock Test 2026 | Free Test Series | Rankdon" },
      {
        name: "description",
        content:
          "Practice free JKSSB MTS (Class-IV) mock tests based on the 100-mark syllabus with -0.25 negative marking, state-wide rank, and instant solutions.",
      },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.rankdon.in/jkssb-mts-class-iv-mock-test",
      },
    ],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(faqSchema) },
      { type: "application/ld+json", children: JSON.stringify(breadcrumbSchema) },
    ],
  }),
});

function JkssbMtsClassIvMockTestPage() {
  return (
    <main className="bg-slate-950 text-white">
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,_rgba(34,211,238,0.2),_transparent_40%),radial-gradient(circle_at_15%_80%,_rgba(37,99,235,0.2),_transparent_38%)]" />
        <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
          <div className="max-w-4xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-300/10 px-4 py-2 text-sm font-semibold text-cyan-200">
              <MonitorCheck className="size-4" />
              JKSSB Advt 09 of 2026 • 2,863 Posts (MTS &amp; Class-IV)
            </p>
            <h1 className="mt-7 font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              JKSSB MTS &amp; Class-IV Mock Test 2026 – Free Online Test Series
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
              Prepare for the JKSSB MTS and Class-IV written exam with free timed mock tests.
              Practise the 100-mark syllabus, improve accuracy under negative marking, and review
              instant solutions with a state-wide rank.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="/?tab=free"
                className={`${buttonClass} bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-400/20 hover:bg-cyan-300 focus:ring-cyan-200`}
              >
                Start Free JKSSB MTS Mock Test
                <ArrowRight className="size-4" />
              </a>
              <a
                href="#exam-pattern"
                className={`${buttonClass} border border-white/20 bg-white/10 text-white hover:bg-white/15 focus:ring-white/70`}
              >
                View Exam Pattern
              </a>
            </div>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              icon={<FileText className="size-5" />}
              label="100 Questions"
              value="100 Marks"
            />
            <StatCard icon={<Clock3 className="size-5" />} label="2 Hours" value="120 Mins" />
            <StatCard icon={<Scale className="size-5" />} label="-0.25" value="Negative Marking" />
            <StatCard
              icon={<BookOpenCheck className="size-5" />}
              label="Pay Level SL-1"
              value="₹14,800–₹47,100"
            />
          </div>
        </div>
      </section>

      <section id="exam-pattern" className="scroll-mt-6 bg-slate-900">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:px-10 lg:py-20">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-300">
            Know the paper
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold">
            JKSSB MTS &amp; Class-IV Exam Pattern
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-400">
            Use the subject-wise weightage to organize preparation for the 2026 written examination.
          </p>
          <div className="mt-8 overflow-hidden rounded-2xl border border-white/10 shadow-xl">
            <table className="w-full border-collapse text-left text-sm">
              <caption className="sr-only">
                JKSSB MTS and Class-IV exam pattern, questions, and marks
              </caption>
              <thead className="bg-cyan-400 text-slate-950">
                <tr>
                  <th scope="col" className="px-5 py-4 font-bold">
                    Subject
                  </th>
                  <th scope="col" className="px-5 py-4 font-bold">
                    Questions
                  </th>
                  <th scope="col" className="px-5 py-4 font-bold">
                    Marks
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 bg-slate-950">
                {examPattern.map(([subject, questions, marks], index) => (
                  <tr
                    key={subject}
                    className={`${index % 2 ? "bg-white/[0.03]" : ""} ${
                      subject === "Total" ? "font-bold text-white" : ""
                    }`}
                  >
                    <th scope="row" className="px-5 py-4 font-medium text-slate-200">
                      {subject}
                    </th>
                    <td className="px-5 py-4 text-slate-400">{questions}</td>
                    <td className="px-5 py-4 text-slate-400">{marks}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 rounded-xl border border-cyan-300/20 bg-cyan-300/10 px-5 py-4 text-sm font-semibold text-cyan-100">
            Total: 100 Questions | 100 Marks | 2 Hours | -0.25 per wrong answer
          </p>
        </div>
      </section>

      <section className="bg-slate-950">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:px-10 lg:py-20">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-300">
            Complete your preparation
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold">
            Complete JKSSB MTS / Class-IV 2026 Guides
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <GuideCard
              href="/jkssb-mts-class-iv-syllabus"
              title="2026 Syllabus & 40-Topic Progress Checklist"
            />
            <GuideCard
              href="/jkssb-mts-class-iv-cutoff-eligibility"
              title="10+2 Eligibility Rules, Vacancies & District Cutoffs"
            />
            <GuideCard
              href="/jkssb-mts-class-iv-previous-year-questions"
              title="100 Solved Practice MCQs & PYQ Patterns"
            />
          </div>
        </div>
      </section>

      <section className="bg-slate-900">
        <div className="mx-auto max-w-4xl px-6 py-16 sm:px-8 lg:py-20">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-300">FAQs</p>
          <h2 className="mt-3 font-display text-3xl font-bold">JKSSB MTS Mock Test FAQs</h2>
          <div className="mt-8 space-y-4">
            {faqs.map(({ question, answer }) => (
              <details
                key={question}
                className="group rounded-2xl border border-white/10 bg-slate-950 p-5"
              >
                <summary className="cursor-pointer list-none font-semibold marker:hidden">
                  {question}
                </summary>
                <p className="mt-3 text-sm leading-6 text-slate-400">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cyan-500 text-slate-950">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 py-14 sm:px-8 lg:flex-row lg:items-center lg:px-10">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-950/70">
              Practise with a plan
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold">
              Ready to Start Your JKSSB MTS Preparation?
            </h2>
          </div>
          <a
            href="/?tab=free"
            className={`${buttonClass} bg-slate-950 text-white hover:bg-slate-800 focus:ring-slate-900`}
          >
            Start Free Mock Test
            <ArrowRight className="size-4" />
          </a>
        </div>
      </section>
    </main>
  );
}

function StatCard({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-5">
      <div className="flex items-center gap-2 text-cyan-300">
        {icon}
        <span className="text-sm font-semibold">{label}</span>
      </div>
      <p className="mt-3 font-display text-lg font-bold text-white">{value}</p>
    </div>
  );
}

function GuideCard({ href, title }: { href: string; title: string }) {
  return (
    <a
      href={href}
      className="rounded-2xl border border-white/10 bg-white/[0.05] p-6 font-display text-lg font-bold text-white shadow-sm transition hover:border-cyan-300/50 hover:bg-white/[0.08] focus:outline-none focus:ring-2 focus:ring-cyan-300"
    >
      {title}
      <span className="mt-4 flex items-center gap-2 text-sm font-semibold text-cyan-300">
        Explore guide <ArrowRight className="size-4" />
      </span>
    </a>
  );
}
