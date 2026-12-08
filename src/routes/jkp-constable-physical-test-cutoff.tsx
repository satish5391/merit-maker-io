import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Activity, ArrowRight, CheckCircle2, CircleAlert, MonitorCheck, Ruler } from "lucide-react";

const faqs = [
  {
    question: "Are PET/PST marks added to the JKP Constable final merit list?",
    answer:
      "No. The written examination marks determine final merit. PST and PET are qualifying stages, and their marks are not added to the merit score.",
  },
  {
    question: "What is the 1600m running time for JKP Constable male candidates?",
    answer:
      "Male candidates up to 30 years must complete the 1600-metre long race in 6 minutes 30 seconds as a qualifying PET standard.",
  },
  {
    question: "What happens if knees or chest touch the ground during push-ups?",
    answer:
      "The stated push-up rule says that touching the ground with the knees or chest leads to disqualification. Follow the technique and instructions given by the test officials.",
  },
  {
    question: "What is a safe written exam score for JKP Constable 2026?",
    answer:
      "There is no guaranteed safe score because cutoffs vary with vacancies, paper difficulty, category, and competition. Previous Open Merit final cutoffs are a reference only; targeting 75+ in timed practice can help you build a stronger written score, but does not guarantee selection.",
  },
];

const cutoffCategories = ["OM", "RBA", "SC", "ST-1", "ST-2", "OBC", "ALC/IB", "EWS"] as const;

type CutoffRow = {
  post: string;
  scores: readonly string[];
};

const generalCutoffs: CutoffRow[] = [
  {
    post: "Constable Executive (Jammu Div.)",
    scores: ["65.25", "62.25", "53.25", "49.50", "56.25", "50.00", "61.25", "42.25"],
  },
  {
    post: "Constable Executive (Kashmir Div.)",
    scores: ["70.25", "68.75", "47.50", "46.25", "51.00", "54.50", "52.75", "31.50"],
  },
  {
    post: "Constable Armed / IRP (UT)",
    scores: ["62.75", "61.00", "49.00", "43.75", "49.75", "46.00", "54.00", "32.50"],
  },
  {
    post: "Constable SDRF (UT)",
    scores: ["71.00", "69.50", "53.75", "49.00", "62.75", "58.75", "60.00", "50.25"],
  },
  {
    post: "Constable Telecommunication (UT)",
    scores: ["60.75", "58.75", "45.00", "45.25", "52.50", "48.25", "49.00", "40.50"],
  },
];

const womenCutoffs: CutoffRow[] = [
  {
    post: "Constable Executive (Jammu Div.)",
    scores: ["48.75", "48.75", "48.50", "49.75", "55.50", "50.50", "52.50", "43.50"],
  },
  {
    post: "Constable Executive (Kashmir Div.)",
    scores: ["51.25", "51.25", "—", "47.50", "51.25", "53.75", "50.75", "31.50"],
  },
  {
    post: "Constable Armed / IRP (UT)",
    scores: ["47.75", "47.75", "47.75", "44.50", "47.75", "46.25", "47.75", "33.25"],
  },
  {
    post: "Constable SDRF (UT)",
    scores: ["54.25", "63.75", "—", "—", "56.50", "—", "—", "—"],
  },
  {
    post: "Constable Telecommunication (UT)",
    scores: ["48.25", "48.25", "45.25", "48.75", "49.25", "48.25", "48.00", "39.75"],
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
      name: "JKP Constable Mock Test",
      item: "https://www.rankdon.in/jkp-constable-mock-test",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Physical Test & Cutoff",
      item: "https://www.rankdon.in/jkp-constable-physical-test-cutoff",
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
const inputClass =
  "mt-2 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200";

type Gender = "male" | "female";
type HeightUnit = "feet-inches" | "cm";

export const Route = createFileRoute("/jkp-constable-physical-test-cutoff")({
  component: JkpConstablePhysicalTestCutoffPage,
  head: () => ({
    meta: [
      { title: "JKP Constable Physical Test (PET/PST) & Cutoff – Rankdon" },
      {
        name: "description",
        content:
          "Check JKP Constable 2026 PST height, chest, 1600m running time, push-up rules, and previous JKSSB final cutoffs. Practice free written mocks.",
      },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.rankdon.in/jkp-constable-physical-test-cutoff",
      },
    ],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(breadcrumbSchema) },
      { type: "application/ld+json", children: JSON.stringify(faqSchema) },
    ],
  }),
});

function JkpConstablePhysicalTestCutoffPage() {
  const [cutoffList, setCutoffList] = useState<"general" | "women">("general");
  const cutoffRows = cutoffList === "general" ? generalCutoffs : womenCutoffs;

  return (
    <main className="bg-slate-950 text-white">
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,_rgba(34,211,238,0.2),_transparent_40%),radial-gradient(circle_at_15%_80%,_rgba(37,99,235,0.2),_transparent_38%)]" />
        <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
          <div className="max-w-4xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-300/10 px-4 py-2 text-sm font-semibold text-cyan-200">
              <MonitorCheck className="size-4" />
              Selection Process, PET/PST &amp; Cutoffs
            </p>
            <h1 className="mt-7 font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              JKP Constable Physical Test (PST/PET) Rules &amp; Previous Cutoffs
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
              The written examination marks solely determine final merit. The Physical Standard Test
              (PST) and Physical Endurance Test (PET) are qualifying stages; their marks are not
              added to your merit score.
            </p>
            <div className="mt-8">
              <a
                href="/jkp-constable-mock-test"
                className={`${buttonClass} bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-400/20 hover:bg-cyan-300 focus:ring-cyan-200`}
              >
                Practice Written Exam Free Mocks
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
              Check your standards
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold">Quick PST Eligibility Checker</h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Enter your details for an instant comparison with the listed height and chest
              standards. PET targets are shown below as qualifying requirements.
            </p>
          </div>
          <EligibilityChecker />
        </div>
      </section>

      <section className="bg-slate-100 text-slate-800">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:px-10 lg:py-20">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-700">
              Physical Standard Test
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold">JKP Constable PST Standards</h2>
          </div>
          <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full border-collapse text-left text-sm">
              <caption className="sr-only">
                JKP Constable physical standard test requirements
              </caption>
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
              <tbody className="divide-y divide-slate-200">
                <tr>
                  <th scope="row" className="px-5 py-4 font-medium text-slate-800">
                    Male
                  </th>
                  <td className="px-5 py-4 text-slate-600">5′6″</td>
                  <td className="px-5 py-4 text-slate-600">32″</td>
                  <td className="px-5 py-4 text-slate-600">33.5″</td>
                </tr>
                <tr className="bg-slate-50">
                  <th scope="row" className="px-5 py-4 font-medium text-slate-800">
                    Female
                  </th>
                  <td className="px-5 py-4 text-slate-600">5′2″</td>
                  <td className="px-5 py-4 text-slate-600" colSpan={2}>
                    Not Applicable
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 rounded-xl border border-cyan-100 bg-cyan-50 px-5 py-4 text-sm leading-6 text-cyan-950">
            <strong>Height relaxation:</strong> Gorkha Community and Bot Tribe candidates receive 2
            inches of height relaxation: Male 5′4″ and Female 5′0″.
          </p>
        </div>
      </section>

      <section className="bg-white text-slate-800">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:px-10 lg:py-20">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-700">
              Qualifying only
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold">Physical Endurance Test (PET)</h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Candidates must meet the applicable endurance targets to qualify. PET performance does
              not add marks to final merit.
            </p>
          </div>
          <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full border-collapse text-left text-sm">
              <caption className="sr-only">
                Standard JKP Constable physical endurance test requirements up to age 30
              </caption>
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th scope="col" className="px-5 py-4 font-semibold">
                    Candidate (up to 30 years)
                  </th>
                  <th scope="col" className="px-5 py-4 font-semibold">
                    Long Race
                  </th>
                  <th scope="col" className="px-5 py-4 font-semibold">
                    Additional Event
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <th scope="row" className="px-5 py-4 font-medium text-slate-800">
                    Male
                  </th>
                  <td className="px-5 py-4 text-slate-600">1600m in 6 min 30 sec</td>
                  <td className="px-5 py-4 text-slate-600">20 push-ups</td>
                </tr>
                <tr className="bg-slate-50">
                  <th scope="row" className="px-5 py-4 font-medium text-slate-800">
                    Female
                  </th>
                  <td className="px-5 py-4 text-slate-600">1000m in 6 min 30 sec</td>
                  <td className="px-5 py-4 text-slate-600">
                    4 kg shot put: 14.5 feet in 3 attempts
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-6 text-amber-950 sm:p-6">
            <h3 className="font-display text-lg font-bold">Push-up technique rule</h3>
            <p className="mt-2">
              One complete up-down cycle counts as one push-up. Knees or chest touching the ground
              causes disqualification.
            </p>
          </div>

          <div className="mt-10">
            <h3 className="font-display text-xl font-bold">Ex-Servicemen PET Age Relaxations</h3>
            <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
              <table className="w-full border-collapse text-left text-sm">
                <caption className="sr-only">
                  Ex-servicemen age-wise JKP Constable PET relaxations
                </caption>
                <thead className="bg-slate-900 text-white">
                  <tr>
                    <th scope="col" className="px-5 py-4 font-semibold">
                      Age
                    </th>
                    <th scope="col" className="px-5 py-4 font-semibold">
                      Male
                    </th>
                    <th scope="col" className="px-5 py-4 font-semibold">
                      Female
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  <tr>
                    <th scope="row" className="px-5 py-4 font-medium text-slate-800">
                      30–40 years
                    </th>
                    <td className="px-5 py-4 text-slate-600">
                      1600m race in 7 min 30 sec + 16 push-ups
                    </td>
                    <td className="px-5 py-4 text-slate-600">
                      1000m race in 7 min 30 sec + 4 kg shot put, 12.5 feet
                    </td>
                  </tr>
                  <tr className="bg-slate-50">
                    <th scope="row" className="px-5 py-4 font-medium text-slate-800">
                      Above 40 years
                    </th>
                    <td className="px-5 py-4 text-slate-600">
                      1600m race in 8 min 30 sec + 12 push-ups
                    </td>
                    <td className="px-5 py-4 text-slate-600">
                      1000m race in 8 min 30 sec + 4 kg shot put, 10.5 feet
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-100 text-slate-800">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:px-10 lg:py-20">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-700">
            Final selection reference
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold">Previous Official Final Cutoffs</h2>
          <p className="mt-3 text-base leading-7 text-slate-600">
            JKSSB Advertisement 01 of 2024 Final Selection List reference, including NCC bonus and
            out of 100 marks.
          </p>
          <div
            className="mt-6 inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-sm"
            role="group"
            aria-label="Select cutoff list"
          >
            <button
              type="button"
              aria-pressed={cutoffList === "general"}
              onClick={() => setCutoffList("general")}
              className={`rounded-lg px-4 py-2.5 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-cyan-300 ${
                cutoffList === "general"
                  ? "bg-slate-900 text-white shadow-sm"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              General / Main List
            </button>
            <button
              type="button"
              aria-pressed={cutoffList === "women"}
              onClick={() => setCutoffList("women")}
              className={`rounded-lg px-4 py-2.5 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-cyan-300 ${
                cutoffList === "women"
                  ? "bg-slate-900 text-white shadow-sm"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              Women&apos;s List
            </button>
          </div>
          <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full min-w-[900px] border-collapse text-left text-sm">
              <caption className="sr-only">
                {cutoffList === "general" ? "General / Main List" : "Women's List"} category-wise
                cutoff scores from the JKSSB Advertisement 01 of 2024 Final Selection List, out of
                100 marks including NCC bonus
              </caption>
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th scope="col" className="px-5 py-4 font-semibold">
                    Post / Cadre
                  </th>
                  {cutoffCategories.map((category) => (
                    <th key={category} scope="col" className="px-5 py-4 font-semibold">
                      {category}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {cutoffRows.map(({ post, scores }, index) => (
                  <tr key={post} className={index % 2 ? "bg-slate-50" : undefined}>
                    <th
                      scope="row"
                      className="whitespace-nowrap px-5 py-4 font-medium text-slate-800"
                    >
                      {post}
                    </th>
                    {scores.map((score, scoreIndex) => (
                      <td key={cutoffCategories[scoreIndex]} className="px-5 py-4 text-slate-600">
                        {score}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm leading-6 text-amber-950">
            Scores reflect the lowest selected marks (written + NCC bonus, out of 100) from the
            JKSSB Advt 01 of 2024 Final Selection List (Feb/Mar 2026). Subsequent waiting-list
            operations and withheld-recommendation cancellations (including Dec 2026 updates)
            slightly lower effective cutoffs in affected categories, and 2026 cycle cutoffs will
            vary based on paper difficulty and vacancies.
          </p>
        </div>
      </section>

      <section className="bg-white text-slate-800">
        <div className="mx-auto max-w-6xl px-6 py-12 sm:px-8 lg:px-10">
          <div className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-cyan-100 bg-cyan-50/70 p-6 shadow-sm sm:flex-row sm:items-center sm:p-8">
            <div>
              <p className="font-display text-xl font-bold text-slate-900">
                Final merit depends 100% on your written exam score. Target 75+ with timed CBT
                practice.
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Build exam speed, review your accuracy, and keep every syllabus topic on track.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="/jkp-constable-mock-test"
                className={`${buttonClass} shrink-0 bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-400/20 hover:bg-cyan-300 focus:ring-cyan-200`}
              >
                Practice Free Mocks
                <ArrowRight className="size-4" />
              </a>
              <a
                href="/jkp-constable-syllabus"
                className={`${buttonClass} shrink-0 border border-slate-300 bg-white text-slate-800 hover:bg-slate-50 focus:ring-cyan-200`}
              >
                View Syllabus
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-100 text-slate-800">
        <div className="mx-auto max-w-4xl px-6 py-16 sm:px-8 lg:py-20">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-700">FAQs</p>
          <h2 className="mt-3 font-display text-3xl font-bold">
            JKP Constable Physical Test &amp; Cutoff FAQs
          </h2>
          <div className="mt-8 space-y-4">
            {faqs.map(({ question, answer }) => (
              <Faq key={question} question={question} answer={answer} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-950 text-white">
        <div className="mx-auto max-w-6xl px-6 py-6 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-sm font-bold text-cyan-200">Related JKP Constable Resources</h2>
            <nav
              aria-label="Related JKP Constable resources"
              className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold"
            >
              <a
                className="text-white underline-offset-4 hover:text-cyan-200 hover:underline"
                href="/jkp-constable-mock-test"
              >
                Mock Test
              </a>
              <a
                className="text-white underline-offset-4 hover:text-cyan-200 hover:underline"
                href="/jkp-constable-syllabus"
              >
                Syllabus &amp; Topic Checklist
              </a>
              <a
                className="text-white underline-offset-4 hover:text-cyan-200 hover:underline"
                href="/jkp-constable-previous-year-questions"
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

function EligibilityChecker() {
  const [gender, setGender] = useState<Gender>("male");
  const [relaxation, setRelaxation] = useState(false);
  const [heightUnit, setHeightUnit] = useState<HeightUnit>("feet-inches");
  const [heightFeet, setHeightFeet] = useState("");
  const [heightInches, setHeightInches] = useState("");
  const [heightCm, setHeightCm] = useState("");
  const [chestUnexpanded, setChestUnexpanded] = useState("");
  const [chestExpanded, setChestExpanded] = useState("");

  const heightInInches = getHeightInInches(heightUnit, heightFeet, heightInches, heightCm);
  const minimumHeight = gender === "male" ? (relaxation ? 64 : 66) : relaxation ? 60 : 62;
  const unexpandedChestValue = parseInputNumber(chestUnexpanded);
  const expandedChestValue = parseInputNumber(chestExpanded);
  const hasHeight = heightInInches !== null;
  const hasChest =
    gender === "female" || (unexpandedChestValue !== null && expandedChestValue !== null);
  const hasCompleteMeasurements = hasHeight && hasChest;
  const meetsHeight = hasHeight && heightInInches >= minimumHeight;
  const meetsChest =
    gender === "female" ||
    (unexpandedChestValue !== null &&
      unexpandedChestValue >= 32 &&
      expandedChestValue !== null &&
      expandedChestValue >= 33.5);
  const meetsStandards = hasCompleteMeasurements && meetsHeight && meetsChest;

  return (
    <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
        <div className="grid gap-6 sm:grid-cols-2">
          <fieldset>
            <legend className="text-sm font-semibold text-slate-800">Gender</legend>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {(["male", "female"] as const).map((option) => (
                <label
                  key={option}
                  className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 py-3 text-sm font-semibold transition ${
                    gender === option
                      ? "border-cyan-500 bg-cyan-50 text-cyan-900"
                      : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <input
                    type="radio"
                    name="gender"
                    value={option}
                    checked={gender === option}
                    onChange={() => setGender(option)}
                    className="accent-cyan-600"
                  />
                  {option === "male" ? "Male" : "Female"}
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="text-sm font-semibold text-slate-800">Community relaxation</legend>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {[
                { value: false, label: "Standard" },
                { value: true, label: "Gorkha / Bot Tribe" },
              ].map(({ value, label }) => (
                <label
                  key={label}
                  className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 py-3 text-center text-sm font-semibold transition ${
                    relaxation === value
                      ? "border-cyan-500 bg-cyan-50 text-cyan-900"
                      : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <input
                    type="radio"
                    name="community-relaxation"
                    checked={relaxation === value}
                    onChange={() => setRelaxation(value)}
                    className="accent-cyan-600"
                  />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        <div className="mt-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <label htmlFor="height-unit" className="text-sm font-semibold text-slate-800">
              Height
            </label>
            <select
              id="height-unit"
              value={heightUnit}
              onChange={(event) => setHeightUnit(event.target.value as HeightUnit)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-200"
            >
              <option value="feet-inches">Feet &amp; inches</option>
              <option value="cm">Centimetres (cm)</option>
            </select>
          </div>
          {heightUnit === "feet-inches" ? (
            <div className="mt-2 grid grid-cols-2 gap-3">
              <label className="text-xs font-medium text-slate-500">
                Feet
                <input
                  type="number"
                  min="0"
                  step="1"
                  inputMode="numeric"
                  value={heightFeet}
                  onChange={(event) => setHeightFeet(event.target.value)}
                  className={inputClass}
                  placeholder="e.g. 5"
                />
              </label>
              <label className="text-xs font-medium text-slate-500">
                Inches
                <input
                  type="number"
                  min="0"
                  max="11.99"
                  step="any"
                  inputMode="decimal"
                  value={heightInches}
                  onChange={(event) => setHeightInches(event.target.value)}
                  className={inputClass}
                  placeholder="e.g. 6"
                />
              </label>
            </div>
          ) : (
            <label className="mt-2 block text-xs font-medium text-slate-500" htmlFor="height-cm">
              Centimetres
              <input
                id="height-cm"
                type="number"
                min="1"
                step="any"
                inputMode="decimal"
                value={heightCm}
                onChange={(event) => setHeightCm(event.target.value)}
                className={inputClass}
                placeholder="e.g. 168"
              />
            </label>
          )}
        </div>

        {gender === "male" && (
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-semibold text-slate-800" htmlFor="chest-unexpanded">
              Chest, unexpanded (inches)
              <input
                id="chest-unexpanded"
                type="number"
                min="0"
                step="any"
                inputMode="decimal"
                value={chestUnexpanded}
                onChange={(event) => setChestUnexpanded(event.target.value)}
                className={inputClass}
                placeholder="Minimum 32"
              />
            </label>
            <label className="text-sm font-semibold text-slate-800" htmlFor="chest-expanded">
              Chest, expanded (inches)
              <input
                id="chest-expanded"
                type="number"
                min="0"
                step="any"
                inputMode="decimal"
                value={chestExpanded}
                onChange={(event) => setChestExpanded(event.target.value)}
                className={inputClass}
                placeholder="Minimum 33.5"
              />
            </label>
          </div>
        )}
      </div>

      <div className="rounded-2xl border border-cyan-100 bg-cyan-50/50 p-5 shadow-sm sm:p-7">
        <div className="flex items-center gap-3">
          <Ruler className="size-6 text-cyan-700" />
          <h3 className="font-display text-xl font-bold text-slate-900">Your PST Result</h3>
        </div>
        {!hasCompleteMeasurements ? (
          <div className="mt-5 flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 text-sm leading-6 text-slate-600">
            <Activity className="mt-0.5 size-5 shrink-0 text-cyan-700" />
            <p>
              Enter your {gender === "male" ? "height and both chest measurements" : "height"} to
              see whether you meet the listed PST standards.
            </p>
          </div>
        ) : (
          <div
            className={`mt-5 flex items-start gap-3 rounded-xl border p-4 text-sm leading-6 ${
              meetsStandards
                ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                : "border-rose-200 bg-rose-50 text-rose-900"
            }`}
            role="status"
            aria-live="polite"
          >
            {meetsStandards ? (
              <CheckCircle2 className="mt-0.5 size-5 shrink-0" />
            ) : (
              <CircleAlert className="mt-0.5 size-5 shrink-0" />
            )}
            <p>
              {meetsStandards
                ? "Your entered measurements meet the listed PST standards."
                : "Your entered measurements do not meet all of the listed PST standards."}
            </p>
          </div>
        )}

        <div className="mt-5 rounded-xl border border-white bg-white p-4">
          <p className="text-sm font-bold text-slate-900">
            Minimum height: {formatHeight(minimumHeight)}
            {relaxation ? " (relaxed)" : ""}
          </p>
          {gender === "male" && (
            <p className="mt-1 text-sm leading-6 text-slate-600">
              Chest: 32″ unexpanded and 33.5″ expanded.
            </p>
          )}
        </div>

        <div className="mt-5">
          <p className="text-sm font-bold text-slate-900">Required PET targets (qualifying)</p>
          {gender === "male" ? (
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Up to 30 years: 1600m race in 6 min 30 sec and 20 push-ups.
            </p>
          ) : (
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Up to 30 years: 1000m race in 6 min 30 sec and 4 kg shot put 14.5 feet in 3 attempts.
            </p>
          )}
        </div>
        <p className="mt-5 text-xs leading-5 text-slate-500">
          This quick check is an informational guide. Refer to the latest JKSSB notification and
          official measurement instructions for eligibility.
        </p>
      </div>
    </div>
  );
}

function getHeightInInches(
  unit: HeightUnit,
  feetInput: string,
  inchesInput: string,
  centimetresInput: string,
): number | null {
  if (unit === "cm") {
    const centimetres = parseInputNumber(centimetresInput);
    return centimetres !== null && centimetres > 0 ? centimetres / 2.54 : null;
  }

  const feet = parseInputNumber(feetInput);
  const inches = parseInputNumber(inchesInput);
  if (feet === null || inches === null || feet < 0 || inches < 0 || inches >= 12) return null;
  return feet * 12 + inches;
}

function parseInputNumber(value: string): number | null {
  if (value.trim() === "") return null;
  const parsedValue = Number(value);
  return Number.isFinite(parsedValue) && parsedValue >= 0 ? parsedValue : null;
}

function formatHeight(totalInches: number): string {
  const feet = Math.floor(totalInches / 12);
  const inches = totalInches % 12;
  return `${feet}′${Number.isInteger(inches) ? inches : inches.toFixed(2)}″`;
}

function Faq({ question, answer }: { question: string; answer: string }) {
  return (
    <details className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <summary className="cursor-pointer list-none font-semibold marker:hidden">{question}</summary>
      <p className="mt-3 text-sm leading-6 text-slate-600">{answer}</p>
    </details>
  );
}
