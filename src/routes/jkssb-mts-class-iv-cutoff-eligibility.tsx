import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import type { ReactNode } from "react";
import { ArrowRight, CircleAlert, MonitorCheck } from "lucide-react";

const cutoffCategories = [
  "OM",
  "RBA",
  "SC",
  "ST",
  "EWS",
  "ALC/IB",
  "OBC / Social Caste*",
  "ESM",
] as const;

type CutoffRow = {
  district: string;
  scores: readonly number[];
};

const referenceCutoffs: CutoffRow[] = [
  { district: "Anantnag", scores: [51.75, 48, 40.69, 39, 44.75, 42.76, 48.25, 25.87] },
  { district: "Bandipora", scores: [51.99, 48.33, 44.9, 44.29, 48.03, 45.99, 50, 30] },
  { district: "Baramulla", scores: [49.08, 45.5, 39.3, 36.97, 41.97, 40.65, 45.02, 23.86] },
  { district: "Budgam", scores: [50.25, 47, 41.32, 37.73, 44.38, 41.99, 45.65, 25.38] },
  { district: "Doda", scores: [49.99, 46.99, 43.17, 39.3, 46.25, 44, 47.64, 28.17] },
  { district: "Ganderbal", scores: [53.66, 49.25, 44.63, 44.23, 50.75, 49.5, 51.16, 31.25] },
  { district: "Jammu", scores: [50.75, 45.99, 46.52, 39.29, 44.56, 46.52, 47.92, 31] },
  { district: "Kathua", scores: [49.99, 45.99, 42.85, 39.23, 45.36, 43.75, 47.64, 28.17] },
  { district: "Kishtwar", scores: [51.99, 49.08, 44.9, 42.23, 48.5, 46.99, 50.54, 30.86] },
  { district: "Kulgam", scores: [54.23, 51.32, 45, 41.24, 49, 46.99, 49.99, 33] },
  { district: "Kupwara", scores: [51.24, 48.17, 42.66, 40.05, 45.56, 43.74, 48.5, 27.75] },
  { district: "Poonch", scores: [52.75, 49.08, 45, 46.51, 51.16, 49.28, 50.54, 33.63] },
  { district: "Pulwama", scores: [55.2, 50, 45.36, 41.99, 51.26, 50.54, 53.28, 33] },
  { district: "Rajouri", scores: [50.5, 46.99, 42.34, 43.02, 46.99, 46.5, 47.75, 30.28] },
  { district: "Ramban", scores: [51.75, 48.42, 44.34, 42.23, 48.42, 47.75, 49.25, 30.23] },
  { district: "Reasi", scores: [51.99, 48.5, 44.9, 41.75, 48.68, 48.03, 50.69, 31.52] },
  { district: "Samba", scores: [54, 49.09, 49.5, 43.52, 51.26, 50.36, 51.96, 38.02] },
  { district: "Shopian", scores: [53.28, 49.9, 45.99, 41, 49.99, 47.75, 49.99, 32.25] },
  { district: "Srinagar", scores: [50.75, 46.66, 41.97, 38.53, 44.99, 44, 46.99, 26.81] },
  { district: "Udhampur", scores: [50.65, 47, 43.77, 39.63, 46.25, 44.23, 47.64, 28.77] },
  {
    district: "Divisional Jammu",
    scores: [47.56, 43.6, 41.34, 37.17, 38, 40.2, 43.06, 23.74],
  },
];

const faqs = [
  {
    question: "What is the maximum qualification for JKSSB MTS and Class-IV?",
    answer:
      "The MTS/Class-IV minimum qualification is Matric (10th) and the maximum is 10+2. Sanitation Worker posts have an 8th-pass minimum and the same 10+2 maximum. Candidates with qualifications above 10+2 are ineligible under the stated maximum qualification rule.",
  },
  {
    question: "Does JKSSB MTS selection include PET or PST?",
    answer:
      "No. This recruitment does not have a physical efficiency or physical standards test. Selection proceeds through the written examination and document verification as described in the notification.",
  },
  {
    question: "Are the JKSSB Class-IV 2021 cutoffs the expected 2026 cutoffs?",
    answer:
      "No. The 2021 merit points are historical references only. The 2026 expected score ranges on this page are planning estimates, not official cutoffs or a guarantee of selection.",
  },
  {
    question: "Is J&K UT domicile required for the JKSSB MTS posts?",
    answer:
      "Yes. A valid domicile certificate for the Union Territory of Jammu and Kashmir is mandatory. Confirm the full documentary requirements and age rules in the official notification.",
  },
];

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
    {
      "@type": "ListItem",
      position: 3,
      name: "Cutoff & Eligibility",
      item: "https://www.rankdon.in/jkssb-mts-class-iv-cutoff-eligibility",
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

type CutoffTab = "reference" | "target";

export const Route = createFileRoute("/jkssb-mts-class-iv-cutoff-eligibility")({
  component: JkssbMtsClassIvCutoffEligibilityPage,
  head: () => ({
    meta: [
      { title: "JKSSB MTS & Class 4 Cut Off, 10+2 Eligibility & Vacancies 2026" },
      {
        name: "description",
        content:
          "Check JKSSB MTS (Class-IV) 10+2 qualification rules, 2,863 category-wise vacancies, selection process, and previous district-wise cutoffs.",
      },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.rankdon.in/jkssb-mts-class-iv-cutoff-eligibility",
      },
    ],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(breadcrumbSchema) },
      { type: "application/ld+json", children: JSON.stringify(faqSchema) },
    ],
  }),
});

function JkssbMtsClassIvCutoffEligibilityPage() {
  const [cutoffTab, setCutoffTab] = useState<CutoffTab>("reference");
  const [districtFilter, setDistrictFilter] = useState("");
  const visibleRows = referenceCutoffs.filter((row) =>
    row.district.toLowerCase().includes(districtFilter.trim().toLowerCase()),
  );

  return (
    <main className="bg-slate-950 text-white">
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,_rgba(34,211,238,0.2),_transparent_40%),radial-gradient(circle_at_15%_80%,_rgba(37,99,235,0.2),_transparent_38%)]" />
        <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
          <div className="max-w-4xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-300/10 px-4 py-2 text-sm font-semibold text-cyan-200">
              <MonitorCheck className="size-4" />
              JKSSB Advt 09 of 2026 • 2,863 Vacancies
            </p>
            <h1 className="mt-7 font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              JKSSB MTS &amp; Class-IV Eligibility, Vacancies &amp; District-Wise Cutoffs
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
              Review the 10+2 maximum qualification rule, age limits, category-wise vacancies, and
              historical district cutoffs before planning your JKSSB MTS preparation.
            </p>
            <div className="mt-8">
              <a
                href="/jkssb-mts-class-iv-mock-test"
                className={`${buttonClass} bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-400/20 hover:bg-cyan-300 focus:ring-cyan-200`}
              >
                Practice Free JKSSB MTS Mock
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
              Check your eligibility
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold">
              JKSSB MTS Eligibility &amp; Selection Process
            </h2>
          </div>
          <div className="mt-8 rounded-2xl border border-amber-300 bg-amber-50 p-5 text-sm leading-7 text-amber-950 shadow-sm sm:p-7">
            <div className="flex items-start gap-3">
              <CircleAlert className="mt-1 size-6 shrink-0 text-amber-700" />
              <div>
                <h3 className="font-display text-xl font-bold">Maximum Qualification Rule</h3>
                <p className="mt-2">
                  Unlike police constable posts, JKSSB Class-IV / MTS has{" "}
                  <strong>
                    no physical efficiency test (PET) or physical standards test (PST)
                  </strong>
                  . The MTS rule is strict:{" "}
                  <strong>minimum Matric (10th) and maximum 10+2 (12th pass)</strong>. Sanitation
                  Worker posts require at least 8th pass and also cap the maximum qualification at
                  10+2. Candidates with a graduation or higher degree are ineligible under the
                  maximum qualification rule. Selection is through the written examination followed
                  by document verification.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10">
            <h3 className="font-display text-xl font-bold">Eligibility &amp; Age Limits</h3>
            <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <caption className="sr-only">
                  JKSSB MTS category age eligibility as on 1 January 2026
                </caption>
                <thead className="bg-slate-900 text-white">
                  <tr>
                    <th scope="col" className="px-5 py-4 font-semibold">
                      Category / Requirement
                    </th>
                    <th scope="col" className="px-5 py-4 font-semibold">
                      Age / Details
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  <tr>
                    <th scope="row" className="px-5 py-4 font-medium text-slate-800">
                      Open Merit (OM)
                    </th>
                    <td className="px-5 py-4 text-slate-600">18–40 years</td>
                  </tr>
                  <tr className="bg-slate-50">
                    <th scope="row" className="px-5 py-4 font-medium text-slate-800">
                      SC / ST-1 / ST-2 / RBA / ALC/IB / EWS / OBC
                    </th>
                    <td className="px-5 py-4 text-slate-600">Up to 43 years</td>
                  </tr>
                  <tr>
                    <th scope="row" className="px-5 py-4 font-medium text-slate-800">
                      Persons with Benchmark Disabilities (PwBD)
                    </th>
                    <td className="px-5 py-4 text-slate-600">Up to 42 years</td>
                  </tr>
                  <tr className="bg-slate-50">
                    <th scope="row" className="px-5 py-4 font-medium text-slate-800">
                      Age reference date
                    </th>
                    <td className="px-5 py-4 text-slate-600">01-01-2026</td>
                  </tr>
                  <tr>
                    <th scope="row" className="px-5 py-4 font-medium text-slate-800">
                      J&amp;K domicile
                    </th>
                    <td className="px-5 py-4 text-slate-600">Mandatory</td>
                  </tr>
                  <tr className="bg-slate-50">
                    <th scope="row" className="px-5 py-4 font-medium text-slate-800">
                      Pay Level SL-1
                    </th>
                    <td className="px-5 py-4 text-slate-600">₹14,800–₹47,100</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-100 text-slate-800">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:px-10 lg:py-20">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-700">
              Advt 09 of 2026
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold">2,863 Category-Wise Vacancies</h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Vacancy totals below follow the advertised category and cadre distribution.
            </p>
          </div>
          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            <VacancyTable
              title="Category Breakdown"
              rows={[
                ["OM", "1,178"],
                ["ST-1", "293"],
                ["ST-2", "286"],
                ["RBA", "271"],
                ["EWS", "253"],
                ["SC", "246"],
                ["OBC", "221"],
                ["ALC/IB", "115"],
                ["Total", "2,863"],
              ]}
            />
            <VacancyTable
              title="Cadre Distribution"
              rows={[
                ["UT", "105"],
                ["Divisional Jammu", "1,093"],
                ["Divisional Kashmir", "897"],
                ["20 District Cadres", "768"],
                ["Total", "2,863"],
              ]}
            />
          </div>
          <p className="mt-5 text-xs leading-5 text-slate-500">
            Verify post-specific qualification, category, age relaxation and vacancy details in the{" "}
            <a
              className="font-semibold text-cyan-800 underline underline-offset-2"
              href="https://jkssb.nic.in/Pdf/ADVT_09OF2026_01092026.pdf"
              target="_blank"
              rel="noreferrer"
            >
              official Advt 09 of 2026 notification
            </a>
            .
          </p>
        </div>
      </section>

      <section className="bg-white text-slate-800">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:px-10 lg:py-20">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-700">
              District and category trends
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold">
              JKSSB Class-IV District-Wise Cutoffs
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Compare the 2021 official reference merit points with an indicative 2026 planning
              range. Search by district or divisional cadre.
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div
              className="inline-flex flex-wrap gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1"
              role="group"
              aria-label="Select cutoff table"
            >
              <button
                type="button"
                aria-pressed={cutoffTab === "reference"}
                onClick={() => setCutoffTab("reference")}
                className={`rounded-lg px-4 py-2.5 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-cyan-300 ${
                  cutoffTab === "reference"
                    ? "bg-slate-900 text-white shadow-sm"
                    : "text-slate-600 hover:bg-white"
                }`}
              >
                2021 Official Reference Cutoffs
              </button>
              <button
                type="button"
                aria-pressed={cutoffTab === "target"}
                onClick={() => setCutoffTab("target")}
                className={`rounded-lg px-4 py-2.5 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-cyan-300 ${
                  cutoffTab === "target"
                    ? "bg-slate-900 text-white shadow-sm"
                    : "text-slate-600 hover:bg-white"
                }`}
              >
                2026 Expected Target Score
              </button>
            </div>
            <div className="w-full sm:max-w-xs">
              <label htmlFor="district-filter" className="text-sm font-semibold text-slate-700">
                Filter by District
              </label>
              <input
                id="district-filter"
                type="search"
                value={districtFilter}
                onChange={(event) => setDistrictFilter(event.target.value)}
                placeholder="Filter by District..."
                className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200"
              />
            </div>
          </div>

          <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full min-w-[1120px] border-collapse text-left text-sm">
              <caption className="sr-only">
                {cutoffTab === "reference"
                  ? "2021 official JKSSB Class-IV district-wise cutoff reference points"
                  : "Indicative 2026 JKSSB Class-IV expected target score ranges"}
              </caption>
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th scope="col" className="sticky left-0 bg-slate-900 px-4 py-4 font-semibold">
                    District / Cadre
                  </th>
                  {cutoffCategories.map((category) => (
                    <th key={category} scope="col" className="px-4 py-4 font-semibold">
                      {category}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {visibleRows.map(({ district, scores }, rowIndex) => (
                  <tr key={district} className={rowIndex % 2 ? "bg-slate-50" : undefined}>
                    <th
                      scope="row"
                      className={`sticky left-0 whitespace-nowrap px-4 py-3.5 font-medium text-slate-800 ${
                        rowIndex % 2 ? "bg-slate-50" : "bg-white"
                      }`}
                    >
                      {district}
                    </th>
                    {scores.map((score, scoreIndex) => (
                      <td
                        key={`${district}-${cutoffCategories[scoreIndex]}`}
                        className="whitespace-nowrap px-4 py-3.5 text-slate-600"
                      >
                        {cutoffTab === "reference"
                          ? score.toFixed(2)
                          : `${(score + 2).toFixed(2)}–${(score + 4).toFixed(2)}`}
                      </td>
                    ))}
                  </tr>
                ))}
                {visibleRows.length === 0 && (
                  <tr>
                    <td
                      colSpan={cutoffCategories.length + 1}
                      className="px-5 py-10 text-center text-slate-500"
                    >
                      No districts match “{districtFilter}”.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="mt-4 space-y-3 text-sm leading-6">
            {cutoffTab === "reference" ? (
              <p className="rounded-xl border border-cyan-100 bg-cyan-50 px-5 py-4 text-cyan-950">
                These are merit points published in the{" "}
                <a
                  className="font-semibold underline underline-offset-2"
                  href="https://jkssb.nic.in/Pdf/Notice_Cutoff_Point_24062021.pdf"
                  target="_blank"
                  rel="noreferrer"
                >
                  official JKSSB 2021 cutoff notice
                </a>
                . The notice uses the 2021 Social Caste category; this historical value is not a
                direct OBC cutoff comparison for the 2026 notification.
              </p>
            ) : (
              <p className="rounded-xl border border-amber-200 bg-amber-50 px-5 py-4 text-amber-950">
                Planning estimate only: the displayed ranges add 2–4 marks to the 2021 reference
                points. These are not official 2026 cutoffs or a prediction of selection. The Social
                Caste figure is shown only as a historical context for the combined OBC / Social
                Caste column; categories are not directly interchangeable.
              </p>
            )}
            <p className="text-xs text-slate-500">
              ESM is a horizontal reservation category. The historical category table reflects
              categories used in 2021; current reservation labels and vacancy rules may differ.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-slate-100 text-slate-800">
        <div className="mx-auto max-w-6xl px-6 py-12 sm:px-8 lg:px-10">
          <div className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-cyan-100 bg-cyan-50/70 p-6 shadow-sm sm:flex-row sm:items-center sm:p-8">
            <div>
              <p className="font-display text-xl font-bold text-slate-900">
                Know the rules. Now prepare for the written test.
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Practise the 100-mark pattern and review your performance with a timed mock.
              </p>
            </div>
            <a
              href="/jkssb-mts-class-iv-mock-test"
              className={`${buttonClass} shrink-0 bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-400/20 hover:bg-cyan-300 focus:ring-cyan-200`}
            >
              Attempt Free Mock Test
              <ArrowRight className="size-4" />
            </a>
          </div>
        </div>
      </section>

      <section className="bg-slate-100 text-slate-800">
        <div className="mx-auto max-w-4xl px-6 py-16 sm:px-8 lg:py-20">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-700">FAQs</p>
          <h2 className="mt-3 font-display text-3xl font-bold">
            JKSSB MTS Eligibility &amp; Cutoff FAQs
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
            <h2 className="text-sm font-bold text-cyan-200">Related JKSSB MTS Resources</h2>
            <nav
              aria-label="Related JKSSB MTS resources"
              className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold"
            >
              <ResourceLink href="/jkssb-mts-class-iv-mock-test">Mock Test</ResourceLink>
              <ResourceLink href="/jkssb-mts-class-iv-syllabus">
                Syllabus &amp; Checklist
              </ResourceLink>
              <ResourceLink href="/jkssb-mts-class-iv-previous-year-questions">
                Previous Year Questions
              </ResourceLink>
            </nav>
          </div>
        </div>
      </section>
    </main>
  );
}

function VacancyTable({ title, rows }: { title: string; rows: [string, string][] }) {
  return (
    <div>
      <h3 className="font-display text-xl font-bold">{title}</h3>
      <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full border-collapse text-left text-sm">
          <caption className="sr-only">{title} for JKSSB Advt 09 of 2026</caption>
          <thead className="bg-slate-900 text-white">
            <tr>
              <th scope="col" className="px-5 py-4 font-semibold">
                Category / Cadre
              </th>
              <th scope="col" className="px-5 py-4 font-semibold">
                Vacancies
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {rows.map(([name, count], index) => (
              <tr
                key={name}
                className={`${index % 2 ? "bg-slate-50" : ""} ${
                  name === "Total" ? "font-bold text-slate-900" : ""
                }`}
              >
                <th scope="row" className="px-5 py-3.5 font-medium text-slate-800">
                  {name}
                </th>
                <td className="px-5 py-3.5 text-slate-600">{count}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ResourceLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a className="text-white underline-offset-4 hover:text-cyan-200 hover:underline" href={href}>
      {children}
    </a>
  );
}
