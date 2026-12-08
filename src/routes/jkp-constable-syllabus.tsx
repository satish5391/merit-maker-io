import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowDown, ArrowRight, BookOpenCheck, MonitorCheck } from "lucide-react";

const syllabusProgressKey = "rankdon_jkpc_syllabus_progress";

const subjects = [
  {
    id: "english",
    name: "General English",
    marks: 25,
    topics: [
      "Comprehension",
      "Tenses",
      "Rearranging Jumbled Sentences",
      "Narration",
      "Modals",
      "Articles",
      "Clauses",
      "Synonyms & Antonyms",
      "Idioms & Phrases",
      "Active/Passive Voice",
      "Punctuation & Error Spotting",
    ],
  },
  {
    id: "india-gk",
    name: "GK & Current Affairs – India",
    marks: 25,
    topics: [
      "Indian History & Freedom Struggle",
      "First in World & India",
      "Famous Personalities",
      "Books & Authors",
      "Capitals & Currencies",
      "UN Organizations & Veto Powers",
      "Sports",
      "Climate & Crops in India",
      "Indian Constitution (Fundamental Rights & Directive Principles)",
      "Political & Physical Divisions",
      "Rivers & Lakes of India",
      "Centrally Sponsored Schemes",
      "Agriculture & Industrialization",
      "Indian Foreign Trade",
      "National & International Current Affairs",
    ],
  },
  {
    id: "jk-gk",
    name: "GK with Special Reference to J&K",
    marks: 10,
    topics: [
      "Abbreviations & Important Dates",
      "Famous Personalities of J&K",
      "Weather/Climate/Crops & Transport",
      "Important Power Projects & J&K Economy",
      "Rivers & Lakes of J&K",
      "Tourist Destinations",
      "History & Historical Places of J&K",
      "RTI Act",
      "Indus Water Treaty & Economic Impact",
      "Local Current Affairs",
    ],
  },
  {
    id: "numerical-reasoning",
    name: "Numerical & Reasoning Ability",
    marks: 25,
    topics: [
      "Average",
      "Percentage",
      "Profit & Loss",
      "Ratio & Proportion",
      "Speed/Distance/Time",
      "Basic Algebra",
      "Mensuration",
      "Number/Letter Series",
      "Coding-Decoding",
      "Blood Relations",
      "Direction Sense",
      "Mathematical Reasoning & Arithmetical Operations",
    ],
  },
  {
    id: "computers",
    name: "Basic Concepts of Computers",
    marks: 15,
    topics: [
      "Computer Terminology",
      "Hardware & Software",
      "Input/Output Devices",
      "MS Word & MS Excel",
      "Storage & Operating Systems",
      "Cyber Safety & Security",
      "Email",
      "Internet Usage & Search Engines",
    ],
  },
] as const;

const allTopicIds = subjects.flatMap((subject) =>
  subject.topics.map((_, index) => `${subject.id}-${index}`),
);

const faqs = [
  {
    question: "What is the official JKSSB JKP Constable 2026 syllabus weightage?",
    answer:
      "The 100-mark paper covers General English (25), GK & Current Affairs – India (25), Numerical & Reasoning Ability (25), Basic Concepts of Computers (15), and GK with Special Reference to J&K (10).",
  },
  {
    question: "How many marks is J&K GK in the JKP Constable exam?",
    answer:
      "GK with Special Reference to J&K carries 10 marks in the 100-mark written examination.",
  },
  {
    question: "Is the syllabus the same for Executive, Armed, IRP, and SDRF?",
    answer:
      "The general written-test sections and their stated weightage are common across these JKP Constable cadres. Always check the latest JKSSB notification for any cadre-specific instructions.",
  },
  {
    question: "Is there negative marking in the JKP Constable written exam?",
    answer: "Yes. The exam pattern includes a penalty of 0.25 marks for each incorrect answer.",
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
      name: "Syllabus",
      item: "https://www.rankdon.in/jkp-constable-syllabus",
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

export const Route = createFileRoute("/jkp-constable-syllabus")({
  component: JkpConstableSyllabusPage,
  head: () => ({
    meta: [
      { title: "JKP Constable Syllabus 2026 | Subject-Wise Topics – Rankdon" },
      {
        name: "description",
        content:
          "Check the official 2026 JKSSB JKP Constable syllabus for Executive, Armed, IRP & SDRF. Track topic-wise progress and practice free CBT mock tests.",
      },
    ],
    links: [{ rel: "canonical", href: "https://www.rankdon.in/jkp-constable-syllabus" }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(breadcrumbSchema) },
      { type: "application/ld+json", children: JSON.stringify(faqSchema) },
    ],
  }),
});

function JkpConstableSyllabusPage() {
  const [checkedTopics, setCheckedTopics] = useState<Set<string>>(() => new Set());
  const [progressLoaded, setProgressLoaded] = useState(false);
  const checkedCount = checkedTopics.size;
  const completion = Math.round((checkedCount / allTopicIds.length) * 100);

  useEffect(() => {
    try {
      const savedProgress = window.localStorage.getItem(syllabusProgressKey);
      if (savedProgress) {
        const parsedProgress: unknown = JSON.parse(savedProgress);
        if (Array.isArray(parsedProgress)) {
          setCheckedTopics(
            new Set(
              parsedProgress.filter(
                (topicId): topicId is string =>
                  typeof topicId === "string" && allTopicIds.includes(topicId),
              ),
            ),
          );
        }
      }
    } catch (error) {
      console.error("Unable to load JKP Constable syllabus progress.", error);
    }
    setProgressLoaded(true);
  }, []);

  useEffect(() => {
    if (!progressLoaded) return;

    try {
      window.localStorage.setItem(syllabusProgressKey, JSON.stringify([...checkedTopics]));
    } catch (error) {
      console.error("Unable to save JKP Constable syllabus progress.", error);
    }
  }, [checkedTopics, progressLoaded]);

  const toggleTopic = (topicId: string) => {
    setCheckedTopics((current) => {
      const next = new Set(current);
      if (next.has(topicId)) next.delete(topicId);
      else next.add(topicId);
      return next;
    });
  };

  const jumpToSyllabus = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    document.getElementById("syllabus")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="bg-slate-950 text-white">
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,_rgba(34,211,238,0.2),_transparent_40%),radial-gradient(circle_at_15%_80%,_rgba(37,99,235,0.2),_transparent_38%)]" />
        <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
          <div className="max-w-4xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-300/10 px-4 py-2 text-sm font-semibold text-cyan-200">
              <MonitorCheck className="size-4" />
              Official 2026 JKSSB Syllabus
            </p>
            <h1 className="mt-7 font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              JKP Constable Syllabus 2026 (Subject-Wise Breakdown)
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
              Get the subject-wise syllabus for Executive, Armed, IRP, and SDRF cadres. Use the
              checklist to track every topic, then practise with a free CBT mock test.
            </p>
            <p className="mt-7 rounded-xl border border-white/10 bg-white/5 px-5 py-4 text-sm font-semibold leading-6 text-cyan-100 sm:text-base">
              100 Questions <span className="px-1 text-cyan-400">|</span> 100 Marks{" "}
              <span className="px-1 text-cyan-400">|</span> 2 Hours{" "}
              <span className="px-1 text-cyan-400">|</span> -0.25 Negative Marking
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="/jkp-constable-mock-test"
                className={`${buttonClass} bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-400/20 hover:bg-cyan-300 focus:ring-cyan-200`}
              >
                Attempt Free Mock Test
                <ArrowRight className="size-4" />
              </a>
              <a
                href="#syllabus"
                onClick={jumpToSyllabus}
                className={`${buttonClass} border border-white/20 bg-white/10 text-white hover:bg-white/15 focus:ring-white/70`}
              >
                Jump to Topic Checklist
                <ArrowDown className="size-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="syllabus" className="scroll-mt-6 bg-white text-slate-800">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 lg:px-10 lg:py-20">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-700">
              Subject-wise checklist
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold">Track Your Syllabus Progress</h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Check off each topic as you complete it. Your progress is saved on this device.
            </p>
          </div>

          <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-5 shadow-sm sm:p-6">
            <div className="flex items-center justify-between gap-4">
              <p className="font-display text-lg font-bold text-slate-900">
                {completion}% Syllabus Completed
              </p>
              <p className="text-sm font-medium text-slate-500">
                {checkedCount} of {allTopicIds.length} topics
              </p>
            </div>
            <div
              className="mt-4 h-3 overflow-hidden rounded-full bg-slate-200"
              role="progressbar"
              aria-label="Syllabus completion"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={completion}
            >
              <div
                className="h-full rounded-full bg-cyan-500 transition-[width] duration-300"
                style={{ width: `${completion}%` }}
              />
            </div>
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            {subjects.map((subject) => (
              <article
                key={subject.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
                  <h3 className="font-display text-xl font-bold text-slate-900">{subject.name}</h3>
                  <span className="shrink-0 rounded-full bg-cyan-50 px-3 py-1 text-sm font-bold text-cyan-800">
                    {subject.marks} Marks
                  </span>
                </div>
                <ul className="mt-4 space-y-3">
                  {subject.topics.map((topic, index) => {
                    const topicId = `${subject.id}-${index}`;
                    return (
                      <li key={topicId}>
                        <label className="flex cursor-pointer items-start gap-3 rounded-lg px-2 py-1.5 text-sm leading-6 text-slate-700 transition hover:bg-slate-50">
                          <input
                            type="checkbox"
                            checked={checkedTopics.has(topicId)}
                            onChange={() => toggleTopic(topicId)}
                            className="mt-1 size-4 shrink-0 accent-cyan-600"
                          />
                          <span
                            className={
                              checkedTopics.has(topicId) ? "text-slate-400 line-through" : ""
                            }
                          >
                            {topic}
                          </span>
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-100 text-slate-800">
        <div className="mx-auto max-w-6xl px-6 py-10 sm:px-8 lg:px-10">
          <div className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-cyan-100 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:p-8">
            <div>
              <p className="font-display text-xl font-bold text-slate-900">
                Finished a topic? Test your speed under real negative marking.
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Put your preparation to the test in a timed JKP Constable CBT mock.
              </p>
            </div>
            <a
              href="/jkp-constable-mock-test"
              className={`${buttonClass} shrink-0 bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-400/20 hover:bg-cyan-300 focus:ring-cyan-200`}
            >
              Attempt Mock Test
              <ArrowRight className="size-4" />
            </a>
          </div>
        </div>
      </section>

      <section className="bg-white text-slate-800">
        <div className="mx-auto max-w-6xl px-6 py-12 sm:px-8 lg:px-10">
          <aside className="rounded-2xl border border-cyan-200 bg-cyan-50/70 p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <BookOpenCheck className="mt-1 size-6 shrink-0 text-cyan-700" />
              <div>
                <h2 className="font-display text-xl font-bold text-slate-900">
                  Telecommunication &amp; Photography Cadres
                </h2>
                <p className="mt-3 text-sm leading-7 text-slate-700">
                  Telecommunication posts include technical questions on Radio Communication, Basic
                  Electronics, Antennas, and Networking alongside the general sections. Photography
                  applicants should also review any post-specific syllabus and instructions in the
                  latest JKSSB notification.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-slate-100 text-slate-800">
        <div className="mx-auto max-w-4xl px-6 py-16 sm:px-8 lg:py-20">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-700">FAQs</p>
          <h2 className="mt-3 font-display text-3xl font-bold">JKP Constable Syllabus FAQs</h2>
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
                href="/jkp-constable-physical-test-cutoff"
              >
                Physical Rules &amp; Cutoffs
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

function Faq({ question, answer }: { question: string; answer: string }) {
  return (
    <details className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <summary className="cursor-pointer list-none font-semibold marker:hidden">{question}</summary>
      <p className="mt-3 text-sm leading-6 text-slate-600">{answer}</p>
    </details>
  );
}
