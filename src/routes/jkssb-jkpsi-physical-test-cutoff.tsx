import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, CircleAlert, MonitorCheck, Ruler } from "lucide-react";

const faqs = [
  {
    question: "What are the male JKPSI physical standards?",
    answer:
      "The stated male PST standards are a minimum height of 5 ft 6 in and chest measurements of 32 in unexpanded and 33.5 in expanded. The male PET includes a 1,600-metre race in 6 minutes 30 seconds and 20 push-ups. Check the latest JKSSB notification for applicable relaxations and exact test instructions.",
  },
  {
    question: "What are the female JKPSI physical standards?",
    answer:
      "The stated female PST minimum height is 5 ft 2 in. The PET includes a 1,000-metre race in 6 minutes 30 seconds and a 4 kg shot put of 14.5 feet within three attempts.",
  },
  {
    question: "Are PST and PET marks added to the JKPSI final merit?",
    answer:
      "PST and PET are qualifying stages; candidates must meet the applicable standards to proceed. Final merit is based on the written examination and any applicable weightage specified in the official recruitment rules.",
  },
  {
    question: "Are the JKPSI 2026 cutoff ranges official?",
    answer:
      "No. The ranges shown are unofficial planning estimates. JKSSB determines and publishes the actual category-wise shortlisting and final selection cutoffs after the relevant stages.",
  },
];

const cutoffRows = [
  { category: "OM", written: "95–105", finalTarget: "108–118" },
  { category: "RBA", written: "85–95", finalTarget: "98–108" },
  { category: "EWS", written: "80–90", finalTarget: "92–102" },
  { category: "OBC", written: "80–90", finalTarget: "92–102" },
  { category: "SC", written: "80–90", finalTarget: "92–102" },
  { category: "ALC/IB", written: "78–88", finalTarget: "90–100" },
  { category: "ST-1", written: "72–82", finalTarget: "84–94" },
  { category: "ST-2", written: "72–82", finalTarget: "84–94" },
];

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.rankdon.in/" },
    {
      "@type": "ListItem",
      position: 2,
      name: "JKSSB JKPSI Mock Test",
      item: "https://www.rankdon.in/jkssb-jkpsi-mock-test",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Physical Test & Cutoff",
      item: "https://www.rankdon.in/jkssb-jkpsi-physical-test-cutoff",
    },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

const buttonClass =
  "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold transition focus:outline-none focus:ring-2 focus:ring-offset-2";

export const Route = createFileRoute("/jkssb-jkpsi-physical-test-cutoff")({
  component: JkssbJkpsiPhysicalTestCutoffPage,
  head: () => ({
    meta: [
      { title: "JKPSI Physical Test (PET/PST) & Expected Cut Off 2026 | Rankdon" },
      {
        name: "description",
        content:
          "Check JKSSB Sub-Inspector (JKPSI) male & female height, chest, 1600m race, push-ups, shot put rules, and category-wise expected cutoffs out of 200.",
      },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.rankdon.in/jkssb-jkpsi-physical-test-cutoff",
      },
    ],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(breadcrumbSchema) },
      { type: "application/ld+json", children: JSON.stringify(faqSchema) },
    ],
  }),
});

function JkssbJkpsiPhysicalTestCutoffPage() {
  return (
    <main className="bg-slate-950 text-white">
      <div className="bg-cyan-400 px-6 py-3 text-center text-slate-950">
        <a
          href="/jkssb-jkpsi-mock-test"
          className="font-bold underline decoration-slate-950/40 underline-offset-4 hover:decoration-slate-950"
        >
          Attempt the Timed JKPSI CBT Mock Test (-0.50 Negative Marking) →
        </a>
      </div>
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,_rgba(34,211,238,0.2),_transparent_40%),radial-gradient(circle_at_15%_80%,_rgba(37,99,235,0.2),_transparent_38%)]" />
        <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
          <div className="max-w-4xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-300/10 px-4 py-2 text-sm font-semibold text-cyan-200">
              <MonitorCheck className="size-4" />
              JKSSB JKPSI PET/PST Standards &amp; Cutoff Guidance
            </p>
            <h1 className="mt-7 font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              JKSSB Sub-Inspector (JKPSI) Physical Standards (PET/PST) &amp; Cutoffs
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
              Review the physical qualification stages and compare category-wise written score
              planning ranges for the JKSSB Sub-Inspector exam. PET/PST are qualifying; the written
              score drives merit, subject to the official rules.
            </p>
            <div className="mt-8">
              <a
                href="/jkssb-jkpsi-mock-test"
                className={`${buttonClass} bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-400/20 hover:bg-cyan-300 focus:ring-cyan-200`}
              >
                Practice the Written Exam
                <ArrowRight className="size-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white text-slate-800">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:px-10 lg:py-20">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-700">
              Selection process
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold">4-Stage JKPSI Selection Flow</h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              PST and PET are qualifying stages. Candidates who qualify proceed through document
              checks and medical requirements under the current recruitment notification.
            </p>
          </div>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                number: "01",
                title: "Written OMR Exam",
                detail: "100 questions · 200 marks",
              },
              {
                number: "02",
                title: "Physical Standard Test",
                detail: "PST · qualifying",
              },
              {
                number: "03",
                title: "Physical Endurance Test",
                detail: "PET · qualifying",
              },
              {
                number: "04",
                title: "Document Verification & Medical",
                detail: "Verification and medical fitness",
              },
            ].map((stage) => (
              <li
                key={stage.number}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-5 shadow-sm"
              >
                <span className="inline-flex size-9 items-center justify-center rounded-full bg-cyan-100 text-sm font-bold text-cyan-900">
                  {stage.number}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
                  {stage.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{stage.detail}</p>
              </li>
            ))}
          </ol>
          <p className="mt-5 rounded-xl border border-cyan-100 bg-cyan-50 px-5 py-4 text-sm leading-6 text-cyan-950">
            <strong>Merit note:</strong> PST and PET are qualifying, not scored. Final merit is
            prepared from written marks and any applicable weightage specified in the notification.
          </p>
        </div>
      </section>

      <section className="bg-slate-100 text-slate-800">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:px-10 lg:py-20">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-700">
              Physical Standard Test
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold">JKPSI PST Measurements</h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Candidates must meet the applicable physical standards in the official recruitment
              notification to proceed to PET.
            </p>
          </div>
          <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <caption className="sr-only">JKSSB JKPSI physical standard test measurements</caption>
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th scope="col" className="px-5 py-4 font-semibold">
                    Candidate
                  </th>
                  <th scope="col" className="px-5 py-4 font-semibold">
                    Minimum Height
                  </th>
                  <th scope="col" className="px-5 py-4 font-semibold">
                    Chest (Unexpanded)
                  </th>
                  <th scope="col" className="px-5 py-4 font-semibold">
                    Chest (Expanded)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <th scope="row" className="px-5 py-4 font-medium text-slate-800">
                    Male
                  </th>
                  <td className="px-5 py-4 text-slate-600">5 ft 6 in</td>
                  <td className="px-5 py-4 text-slate-600">32 in</td>
                  <td className="px-5 py-4 text-slate-600">33.5 in</td>
                </tr>
                <tr className="bg-slate-50">
                  <th scope="row" className="px-5 py-4 font-medium text-slate-800">
                    Female
                  </th>
                  <td className="px-5 py-4 text-slate-600">5 ft 2 in</td>
                  <td className="px-5 py-4 text-slate-600" colSpan={2}>
                    Not applicable
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 rounded-xl border border-cyan-100 bg-cyan-50 px-5 py-4 text-sm leading-6 text-cyan-950">
            <strong>Height relaxation:</strong> Relaxation may apply to candidates from Gorkha and
            Ladakh regions as per the applicable rules. Confirm the qualifying documents and relaxed
            measurement in the current JKSSB notification.
          </p>
        </div>
      </section>

      <section className="bg-white text-slate-800">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:px-10 lg:py-20">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-700">
              Qualifying endurance events
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold">JKPSI PET Race &amp; Events</h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              PET performance is qualifying and does not add marks to the written examination score.
            </p>
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <PhysicalTable
              title="Male Candidates PST/PET"
              caption="Male JKPSI physical endurance test standards"
              rows={[
                ["Long race", "1,600 meters in 6 minutes 30 seconds"],
                ["Push-ups", "20 repetitions"],
              ]}
            />
            <PhysicalTable
              title="Female Candidates PST/PET"
              caption="Female JKPSI physical endurance test standards"
              rows={[
                ["Long race", "1,000 meters in 6 minutes 30 seconds"],
                ["Shot put", "4 kg · 14.5 feet in three attempts"],
              ]}
            />
          </div>
          <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-6 text-amber-950 sm:p-6">
            <h3 className="flex items-center gap-2 font-display text-lg font-bold">
              <Ruler className="size-5" />
              Test technique and attempt rules
            </h3>
            <p className="mt-2">
              One push-up cycle is one complete movement up and down. The female shot put event is 4
              kg, with a 14.5-foot qualifying distance within three attempts. Follow the
              instructions of the test officials and the latest notification.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-slate-100 text-slate-800">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:px-10 lg:py-20">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-700">
              Written score planning
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold">
              Category-Wise JKPSI Target Scores
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Compare planning ranges for written shortlisting to PST/PET with a higher final-merit
              preparation target, out of 200 marks.
            </p>
          </div>
          <p className="mt-6 rounded-xl border border-cyan-100 bg-cyan-50 px-5 py-4 text-sm leading-6 text-cyan-950">
            These planning ranges are modeled on <strong>669 total posts</strong>, a{" "}
            <strong>6x category-wise shortlisting ratio</strong> (about{" "}
            <strong>4,014 candidates</strong>) for PST/PET, and <strong>44,299 candidates</strong>{" "}
            appearing in the written exam. Final-merit targets add approximately{" "}
            <strong>10–13 marks</strong> after physical qualification.
          </p>
          <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full min-w-[760px] border-collapse text-left text-sm">
              <caption className="sr-only">
                Unofficial JKPSI 2026 category-wise written shortlisting estimates and final merit
                targets out of 200
              </caption>
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th scope="col" className="px-5 py-4 font-semibold">
                    Category
                  </th>
                  <th scope="col" className="px-5 py-4 font-semibold">
                    Written Qualification (for PET/PST shortlisting)
                  </th>
                  <th scope="col" className="px-5 py-4 font-semibold">
                    Final Selection Merit Target
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {cutoffRows.map((row, index) => (
                  <tr key={row.category} className={index % 2 ? "bg-slate-50" : undefined}>
                    <th scope="row" className="px-5 py-4 font-medium text-slate-800">
                      {row.category}
                    </th>
                    <td className="px-5 py-4 text-slate-600">{row.written} / 200</td>
                    <td className="px-5 py-4 font-semibold text-cyan-900">
                      {row.finalTarget} / 200
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm leading-6 text-amber-950">
            <p className="flex items-start gap-2">
              <CircleAlert className="mt-0.5 size-5 shrink-0" />
              <span>
                <strong>Unofficial estimates, not guaranteed safe scores.</strong> The written
                shortlisting bands are preliminary estimates. Final-merit targets are aspirational
                planning bands set approximately 10–13 marks above the corresponding shortlisting
                range; actual cutoffs depend on paper difficulty, vacancies, category competition,
                and applicable weightage. Only JKSSB publishes official cutoffs.
              </span>
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white text-slate-800">
        <div className="mx-auto max-w-6xl px-6 py-12 sm:px-8 lg:px-10">
          <div className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-cyan-100 bg-cyan-50/70 p-6 shadow-sm sm:flex-row sm:items-center sm:p-8">
            <div>
              <p className="font-display text-xl font-bold text-slate-900">
                Build your written score before the physical stages.
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Practise the 200-mark JKPSI syllabus in a timed mock test with negative marking.
              </p>
            </div>
            <a
              href="/jkssb-jkpsi-mock-test"
              className={`${buttonClass} shrink-0 bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-400/20 hover:bg-cyan-300 focus:ring-cyan-200`}
            >
              Attempt JKPSI Mock Test
              <ArrowRight className="size-4" />
            </a>
          </div>
        </div>
      </section>

      <section className="bg-slate-100 text-slate-800">
        <div className="mx-auto max-w-4xl px-6 py-16 sm:px-8 lg:py-20">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-700">FAQs</p>
          <h2 className="mt-3 font-display text-3xl font-bold">
            JKPSI Physical Test &amp; Cutoff FAQs
          </h2>
          <div className="mt-8 space-y-4">
            {faqs.map(({ question, answer }) => (
              <details
                key={question}
                className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <summary className="cursor-pointer list-none font-semibold marker:hidden">
                  {question}
                </summary>
                <p className="mt-3 text-sm leading-6 text-slate-600">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-950 text-white">
        <div className="mx-auto max-w-6xl px-6 py-6 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-sm font-bold text-cyan-200">Related JKPSI Resources</h2>
            <nav
              aria-label="Related JKPSI resources"
              className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold"
            >
              <a
                className="text-white underline-offset-4 hover:text-cyan-200 hover:underline"
                href="/jkssb-jkpsi-mock-test"
              >
                Mock Test
              </a>
              <a
                className="text-white underline-offset-4 hover:text-cyan-200 hover:underline"
                href="/jkssb-jkpsi-syllabus"
              >
                Syllabus &amp; Topic Checklist
              </a>
              <a
                className="text-white underline-offset-4 hover:text-cyan-200 hover:underline"
                href="/jkssb-jkpsi-previous-year-questions"
              >
                Previous Year Questions
              </a>
            </nav>
          </div>
        </div>
      </section>
    </main>
  );
}

function PhysicalTable({
  title,
  caption,
  rows,
}: {
  title: string;
  caption: string;
  rows: [string, string][];
}) {
  return (
    <div>
      <h3 className="font-display text-xl font-bold">{title}</h3>
      <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
        <table className="w-full border-collapse text-left text-sm">
          <caption className="sr-only">{caption}</caption>
          <thead className="bg-slate-900 text-white">
            <tr>
              <th scope="col" className="px-5 py-4 font-semibold">
                Event
              </th>
              <th scope="col" className="px-5 py-4 font-semibold">
                Standard
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white">
            {rows.map(([event, standard]) => (
              <tr key={event}>
                <th scope="row" className="px-5 py-4 font-medium text-slate-800">
                  {event}
                </th>
                <td className="px-5 py-4 text-slate-600">{standard}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
