import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowDown, ArrowRight, MonitorCheck } from "lucide-react";

const syllabusProgressKey = "rankdon_jkpsi_syllabus_v1";

const subjects = [
  {
    id: "reasoning",
    name: "A. General Intelligence & Reasoning",
    questions: 20,
    marks: 40,
    topics: [
      "Semantic & Figural Analogy",
      "Classification",
      "Number & Figural Series",
      "Coding-Decoding",
      "Numerical & Symbolic Operations",
      "Space Visualization & Orientation",
      "Venn Diagrams",
      "Drawing Inferences",
      "Punched Hole / Paper Folding",
      "Embedded Figures",
      "Critical Thinking",
      "Emotional & Social Intelligence",
    ],
  },
  {
    id: "general-awareness",
    name: "B. General Awareness",
    questions: 20,
    marks: 40,
    topics: [
      "Current Events (National & International)",
      "Indian History & Culture",
      "Indian Geography & Economy",
      "General Policy (with special reference to J&K UT)",
      "History, Geography & Culture of J&K",
      "Sports",
      "Everyday Science & Scientific Research",
      "People in News",
    ],
  },
  {
    id: "quantitative-aptitude",
    name: "C. Quantitative Aptitude",
    questions: 15,
    marks: 30,
    topics: [
      "Whole Numbers",
      "Decimals & Fractions",
      "Percentage",
      "Ratio & Proportion",
      "Square Roots & Averages",
      "Interest (Simple & Compound)",
      "Profit & Loss",
      "Discount",
      "Partnership Business",
      "Mixture & Alligation",
      "Time & Distance",
      "Time & Work",
    ],
  },
  {
    id: "english-comprehension",
    name: "D. English Comprehension",
    questions: 15,
    marks: 30,
    topics: [
      "Reading Comprehension",
      "Vocabulary (Synonyms & Antonyms)",
      "Grammar & Sentence Structure",
      "Error Spotting",
      "Fill in the Blanks",
      "Idioms & Phrases",
      "Active & Passive Voice",
      "Direct & Indirect Speech",
    ],
  },
  {
    id: "mathematical-abilities",
    name: "E. Mathematical Abilities",
    questions: 15,
    marks: 30,
    topics: [
      "Basic Algebraic Identities & Surds",
      "Linear Equations & Graphs",
      "Triangles (Congruence & Similarity)",
      "Circles, Chords & Tangents",
      "Mensuration (Triangles, Quadrilaterals, Polygons, Circles, Prisms, Cones, Cylinders, Spheres, Pyramids)",
      "Trigonometry (Ratios, Complementary Angles, Heights & Distances)",
      "Statistics & Probability (Histograms, Bar/Pie Charts, Mean/Median/Mode/SD)",
    ],
  },
  {
    id: "computer-proficiency",
    name: "F. Computer Proficiency",
    questions: 15,
    marks: 30,
    topics: [
      "Computer Organization & CPU",
      "Input/Output Devices",
      "Computer Memory & Backup Devices",
      "Ports & Windows Explorer",
      "Keyboard Shortcuts",
      "MS Office (Word, Excel, PowerPoint)",
      "Internet & Email",
      "Networking & Cyber Security Basics",
    ],
  },
] as const;

const allTopicIds = subjects.flatMap((subject) =>
  subject.topics.map((_, index) => `${subject.id}-${index}`),
);

const faqs = [
  {
    question: "How many subjects are in the JKSSB JKPSI syllabus?",
    answer:
      "The syllabus has six sections: General Intelligence & Reasoning, General Awareness, Quantitative Aptitude, English Comprehension, Mathematical Abilities, and Computer Proficiency. Together they cover 100 questions and 200 marks.",
  },
  {
    question: "How many questions and marks are assigned to each JKPSI section?",
    answer:
      "General Intelligence & Reasoning and General Awareness have 20 questions and 40 marks each. Quantitative Aptitude, English Comprehension, Mathematical Abilities, and Computer Proficiency each have 15 questions and 30 marks.",
  },
  {
    question: "Does this JKPSI syllabus checklist save my progress?",
    answer:
      "Yes. Checked topics are saved in this browser using local storage. Use Reset Progress to clear the saved checklist and start over.",
  },
  {
    question: "Where can I practise the JKSSB JKPSI exam pattern?",
    answer:
      "Use the Rankdon JKSSB JKPSI mock test to practise the 200-mark pattern in a timed computer-based test format.",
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
      name: "JKSSB JKPSI Mock Test",
      item: "https://www.rankdon.in/jkssb-jkpsi-mock-test",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "JKPSI Syllabus",
      item: "https://www.rankdon.in/jkssb-jkpsi-syllabus",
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

export const Route = createFileRoute("/jkssb-jkpsi-syllabus")({
  component: JkssbJkpsiSyllabusPage,
  head: () => ({
    meta: [
      { title: "JKSSB Sub Inspector (JKPSI) Syllabus 2026: Topic Checklist" },
      {
        name: "description",
        content:
          "Complete JKSSB Sub-Inspector (JKPSI) 200-mark syllabus across all 6 subjects with an interactive topic-wise preparation checklist.",
      },
    ],
    links: [{ rel: "canonical", href: "https://www.rankdon.in/jkssb-jkpsi-syllabus" }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(breadcrumbSchema) },
      { type: "application/ld+json", children: JSON.stringify(faqSchema) },
    ],
  }),
});

function JkssbJkpsiSyllabusPage() {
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
      console.error("Unable to load JKPSI syllabus progress.", error);
    }
    setProgressLoaded(true);
  }, []);

  useEffect(() => {
    if (!progressLoaded) return;

    try {
      window.localStorage.setItem(syllabusProgressKey, JSON.stringify([...checkedTopics]));
    } catch (error) {
      console.error("Unable to save JKPSI syllabus progress.", error);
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
      <div className="bg-cyan-400 px-6 py-3 text-center text-slate-950">
        <a
          href="/jkssb-jkpsi-mock-test"
          className="font-bold underline decoration-slate-950/40 underline-offset-4 hover:decoration-slate-950"
        >
          Attempt the Timed JKPSI Mock Test (-0.50 Negative Marking) →
        </a>
      </div>
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,_rgba(34,211,238,0.2),_transparent_40%),radial-gradient(circle_at_15%_80%,_rgba(37,99,235,0.2),_transparent_38%)]" />
        <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
          <div className="max-w-4xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-300/10 px-4 py-2 text-sm font-semibold text-cyan-200">
              <MonitorCheck className="size-4" />
              Official 2026 JKSSB JKPSI Syllabus
            </p>
            <h1 className="mt-7 font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              JKSSB Sub-Inspector (JKPSI) Syllabus 2026 &amp; Interactive Checklist
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
              Track your preparation across all six JKPSI syllabus sections, from reasoning and
              general awareness to mathematical abilities and computer proficiency.
            </p>
            <p className="mt-7 rounded-xl border border-white/10 bg-white/5 px-5 py-4 text-sm font-semibold leading-6 text-cyan-100 sm:text-base">
              100 Questions <span className="px-1 text-cyan-400">|</span> 200 Marks{" "}
              <span className="px-1 text-cyan-400">|</span> 2 Hours{" "}
              <span className="px-1 text-cyan-400">|</span> -0.50 Negative Marking
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="/jkssb-jkpsi-mock-test"
                className={`${buttonClass} bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-400/20 hover:bg-cyan-300 focus:ring-cyan-200`}
              >
                Attempt JKPSI Mock Test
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
            <h2 className="mt-3 font-display text-3xl font-bold">
              Track Your JKPSI Syllabus Progress
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Check off a topic as you complete it. Progress saves automatically in this browser.
            </p>
          </div>

          <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-5 shadow-sm sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-display text-lg font-bold text-slate-900">
                  {completion}% Syllabus Completed
                </p>
                <p className="mt-1 text-sm font-medium text-slate-500">
                  {checkedCount} of {allTopicIds.length} topics completed
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCheckedTopics(new Set())}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-cyan-500 hover:text-cyan-700 focus:outline-none focus:ring-2 focus:ring-cyan-500"
              >
                Reset Progress
              </button>
            </div>
            <div
              className="mt-4 h-3 overflow-hidden rounded-full bg-slate-200"
              role="progressbar"
              aria-label="Overall JKPSI syllabus completion"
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
              const sectionTopicIds = subject.topics.map((_, index) => `${subject.id}-${index}`);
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
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
                    <h3 className="font-display text-xl font-bold text-slate-900">
                      {subject.name}
                    </h3>
                    <span className="shrink-0 rounded-full bg-cyan-50 px-3 py-1 text-sm font-bold text-cyan-800">
                      {subject.questions} Qs / {subject.marks} Marks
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
                  <ul className="mt-4 space-y-2">
                    {subject.topics.map((topic, index) => {
                      const topicId = `${subject.id}-${index}`;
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
                Put your JKPSI preparation to the test.
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Practise all six subjects in a timed mock test and review your performance.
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
          <h2 className="mt-3 font-display text-3xl font-bold">JKSSB JKPSI Syllabus FAQs</h2>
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
                href="/jkssb-jkpsi-physical-test-cutoff"
              >
                Physical Test &amp; Cutoff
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
