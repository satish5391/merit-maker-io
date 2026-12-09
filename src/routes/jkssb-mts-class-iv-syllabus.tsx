import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowDown, ArrowRight, BookOpenCheck, MonitorCheck } from "lucide-react";

const syllabusProgressKey = "rankdon_mts_syllabus_v1";

const subjects = [
  {
    id: "mathematics",
    name: "Basic Mathematics",
    marks: 20,
    topicGroups: [
      {
        id: "mathematics",
        name: "Basic Mathematics",
        marks: 20,
        topics: [
          "Percentage",
          "Average",
          "Time",
          "Work & Distance",
          "Ratio & Proportion",
          "Problems of Age",
          "Probability",
          "LCM & HCF",
          "Mensuration",
        ],
      },
    ],
  },
  {
    id: "reasoning",
    name: "Basic Reasoning",
    marks: 20,
    topicGroups: [
      {
        id: "reasoning",
        name: "Basic Reasoning",
        marks: 20,
        topics: [
          "Analogies",
          "Relationship Concepts",
          "Figure Odd One Out",
          "Direct Sense",
          "Figure Series Completion",
          "Venn Diagrams",
          "Number Series",
          "Coding/Decoding",
        ],
      },
    ],
  },
  {
    id: "english",
    name: "Basic English",
    marks: 20,
    topicGroups: [
      {
        id: "english",
        name: "Basic English",
        marks: 20,
        topics: [
          "Articles",
          "Synonyms",
          "Antonyms",
          "Prepositions",
          "Verbs",
          "Reading Comprehension",
          "Determiners",
          "Spellings",
          "Sentences",
        ],
      },
    ],
  },
  {
    id: "general-awareness-science",
    name: "General Awareness & Basic Science",
    marks: 40,
    topicGroups: [
      {
        id: "general-awareness",
        name: "General Awareness",
        marks: 20,
        topics: [
          "Current Events of National Importance",
          "Indian History",
          "Indian Economy",
          "Indian Culture",
          "Indian Geography",
          "Honours & Awards",
          "World of Sports",
          "Popular Personalities",
          "Geographical Discoveries",
          "Principal Languages of India",
          "Capitals & Currencies of Countries",
          "History, Geography, Culture & Economy of UT of J&K",
        ],
      },
      {
        id: "basic-science",
        name: "Basic Science",
        marks: 20,
        topics: [
          "Conventional & Non-Conventional Sources of Energy",
          "Health, Hygiene & Sanitation",
          "Environmental Pollution",
          "Nutrition",
          "Respiration & Excretion",
          "Communicable & Non-Communicable Diseases",
          "Ecosystem (Food Chains & Webs)",
          "Ozone Layer Depletion & Greenhouse Effect",
          "Importance of Water in Life",
        ],
      },
    ],
  },
] as const;

const allTopicIds = subjects.flatMap((subject) =>
  subject.topicGroups.flatMap((group) => group.topics.map((_, index) => `${group.id}-${index}`)),
);

const faqs = [
  {
    question: "What subjects are included in the JKSSB MTS and Class-IV syllabus?",
    answer:
      "The 100-mark syllabus covers Basic Mathematics, Basic Reasoning, Basic English, General Awareness, and Basic Science. General Awareness and Basic Science carry 20 marks each within the combined 40-mark section.",
  },
  {
    question: "How many topics are included in this JKSSB MTS checklist?",
    answer:
      "This checklist contains 47 individual topics across Mathematics, Reasoning, English, General Awareness, and Basic Science. Check off each topic to track your preparation progress on this device.",
  },
  {
    question: "Is there negative marking in the JKSSB MTS written examination?",
    answer:
      "Yes. The examination carries a -0.25 mark penalty for each incorrect answer. Use timed mock tests to practise balancing speed and accuracy.",
  },
  {
    question: "Where can I practise the JKSSB MTS exam pattern?",
    answer:
      "Attempt the JKSSB MTS & Class-IV mock test series on Rankdon to practise the 100-mark pattern and review your performance.",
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
      name: "Syllabus",
      item: "https://www.rankdon.in/jkssb-mts-class-iv-syllabus",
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

export const Route = createFileRoute("/jkssb-mts-class-iv-syllabus")({
  component: JkssbMtsClassIvSyllabusPage,
  head: () => ({
    meta: [
      { title: "JKSSB MTS & Class 4 Syllabus 2026: Topic-Wise Checklist" },
      {
        name: "description",
        content:
          "Complete JKSSB MTS (Class-IV) 100-mark syllabus across Maths, Reasoning, English, GK & Science with an interactive topic tracker.",
      },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.rankdon.in/jkssb-mts-class-iv-syllabus",
      },
    ],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(breadcrumbSchema) },
      { type: "application/ld+json", children: JSON.stringify(faqSchema) },
    ],
  }),
});

function JkssbMtsClassIvSyllabusPage() {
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
      console.error("Unable to load JKSSB MTS syllabus progress.", error);
    }
    setProgressLoaded(true);
  }, []);

  useEffect(() => {
    if (!progressLoaded) return;

    try {
      window.localStorage.setItem(syllabusProgressKey, JSON.stringify([...checkedTopics]));
    } catch (error) {
      console.error("Unable to save JKSSB MTS syllabus progress.", error);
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

  return (
    <main className="bg-slate-950 text-white">
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,_rgba(34,211,238,0.2),_transparent_40%),radial-gradient(circle_at_15%_80%,_rgba(37,99,235,0.2),_transparent_38%)]" />
        <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
          <div className="max-w-4xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-300/10 px-4 py-2 text-sm font-semibold text-cyan-200">
              <MonitorCheck className="size-4" />
              Official 2026 JKSSB MTS &amp; Class-IV Syllabus
            </p>
            <h1 className="mt-7 font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              JKSSB MTS &amp; Class-IV Syllabus 2026 &amp; Topic-Wise Checklist
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
              Review the complete 100-mark syllabus and track all 47 topics as you prepare for JKSSB
              MTS and Class-IV. Your checklist progress is saved on this device.
            </p>
            <p className="mt-7 rounded-xl border border-white/10 bg-white/5 px-5 py-4 text-sm font-semibold leading-6 text-cyan-100 sm:text-base">
              100 Questions <span className="px-1 text-cyan-400">|</span> 100 Marks{" "}
              <span className="px-1 text-cyan-400">|</span> 2 Hours{" "}
              <span className="px-1 text-cyan-400">|</span> -0.25 Negative Marking
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="/jkssb-mts-class-iv-mock-test"
                className={`${buttonClass} bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-400/20 hover:bg-cyan-300 focus:ring-cyan-200`}
              >
                Attempt JKSSB MTS Mock Test
                <ArrowRight className="size-4" />
              </a>
              <a
                href="#syllabus"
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
              Check off each topic as you complete it. Progress saves automatically in this browser.
            </p>
          </div>

          <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-5 shadow-sm sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="font-display text-lg font-bold text-slate-900">
                {completion}% Syllabus Completed
              </p>
              <div className="flex items-center gap-4">
                <p className="text-sm font-medium text-slate-500">
                  {checkedCount} of {allTopicIds.length} topics completed
                </p>
                <button
                  type="button"
                  onClick={() => setCheckedTopics(new Set())}
                  className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-cyan-500 hover:text-cyan-700 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                >
                  Reset Progress
                </button>
              </div>
            </div>
            <div
              className="mt-4 h-3 overflow-hidden rounded-full bg-slate-200"
              role="progressbar"
              aria-label="Overall syllabus completion"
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
            {subjects.map((subject) => {
              const sectionTopicIds = subject.topicGroups.flatMap((group) =>
                group.topics.map((_, index) => `${group.id}-${index}`),
              );
              const sectionCheckedCount = sectionTopicIds.filter((topicId) =>
                checkedTopics.has(topicId),
              ).length;
              const sectionCompletion = Math.round(
                (sectionCheckedCount / sectionTopicIds.length) * 100,
              );

              return (
                <article
                  key={subject.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <h3 className="font-display text-xl font-bold text-slate-900">
                      {subject.name}
                    </h3>
                    <span className="shrink-0 rounded-full bg-cyan-50 px-3 py-1 text-sm font-bold text-cyan-800">
                      {subject.marks} Marks
                    </span>
                  </div>
                  <div className="mt-4 flex items-center justify-between gap-3 text-xs font-medium text-slate-500">
                    <span>
                      {sectionCheckedCount} of {sectionTopicIds.length} topics
                    </span>
                    <span>{sectionCompletion}%</span>
                  </div>
                  <div
                    className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200"
                    role="progressbar"
                    aria-label={`${subject.name} completion`}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={sectionCompletion}
                  >
                    <div
                      className="h-full rounded-full bg-cyan-500 transition-[width] duration-300"
                      style={{ width: `${sectionCompletion}%` }}
                    />
                  </div>
                  <div className="mt-5 space-y-5">
                    {subject.topicGroups.map((group) => (
                      <div key={group.id}>
                        {subject.topicGroups.length > 1 && (
                          <h4 className="mb-2 border-b border-slate-100 pb-2 font-display font-bold text-slate-800">
                            {group.name}{" "}
                            <span className="text-sm font-semibold text-cyan-700">
                              ({group.marks} Marks)
                            </span>
                          </h4>
                        )}
                        <ul className="space-y-2">
                          {group.topics.map((topic, index) => {
                            const topicId = `${group.id}-${index}`;
                            const isChecked = checkedTopics.has(topicId);
                            return (
                              <li key={topicId}>
                                <label className="flex cursor-pointer items-start gap-3 rounded-lg px-2 py-1.5 text-sm leading-6 text-slate-700 transition hover:bg-slate-50">
                                  <input
                                    type="checkbox"
                                    checked={isChecked}
                                    onChange={() => toggleTopic(topicId)}
                                    className="mt-1 size-4 shrink-0 accent-cyan-600"
                                  />
                                  <span className={isChecked ? "text-slate-400 line-through" : ""}>
                                    {topic}
                                  </span>
                                </label>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-slate-100 text-slate-800">
        <div className="mx-auto max-w-6xl px-6 py-10 sm:px-8 lg:px-10">
          <div className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-cyan-100 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:p-8">
            <div>
              <p className="font-display text-xl font-bold text-slate-900">
                Turn your topic checklist into exam-day confidence.
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Practise the full JKSSB MTS pattern with a timed mock test and instant solutions.
              </p>
            </div>
            <a
              href="/jkssb-mts-class-iv-mock-test"
              className={`${buttonClass} shrink-0 bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-400/20 hover:bg-cyan-300 focus:ring-cyan-200`}
            >
              Start Mock Test
              <ArrowRight className="size-4" />
            </a>
          </div>
        </div>
      </section>

      <section className="bg-slate-100 text-slate-800">
        <div className="mx-auto max-w-4xl px-6 py-16 sm:px-8 lg:py-20">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-700">FAQs</p>
          <h2 className="mt-3 font-display text-3xl font-bold">JKSSB MTS Syllabus FAQs</h2>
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
              <a
                className="text-white underline-offset-4 hover:text-cyan-200 hover:underline"
                href="/jkssb-mts-class-iv-mock-test"
              >
                Mock Test
              </a>
              <a
                className="text-white underline-offset-4 hover:text-cyan-200 hover:underline"
                href="/jkssb-mts-class-iv-cutoff-eligibility"
              >
                Eligibility &amp; Cutoffs
              </a>
              <a
                className="text-white underline-offset-4 hover:text-cyan-200 hover:underline"
                href="/jkssb-mts-class-iv-previous-year-questions"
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
