import { createFileRoute } from "@tanstack/react-router";
import { Fragment, useState } from "react";
import type { ReactNode } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  MonitorCheck,
  RotateCcw,
  XCircle,
} from "lucide-react";
import { JKSSB_JKPSI_PRACTICE_MCQS, type JkpsiQuestion } from "../data/jkssb-jkpsi-practice-mcqs";
import { JKSSB_JKPSI_2026_OFFICIAL_PYQS } from "../data/jkssb-jkpsi-2026-official-pyq";

const subjects = [
  "Reasoning",
  "General Awareness",
  "Quantitative Aptitude",
  "English",
  "Mathematical Abilities",
  "Computer Proficiency",
] as const;

type SubjectFilter = "All" | (typeof subjects)[number];
type PaperSelection = "official" | "practice";

const faqs = [
  {
    question: "Does this page include the 29 November 2026 JKSSB JKPSI OMR paper?",
    answer:
      "Yes. The default 29 Nov 2026 Official Paper tab presents the JKSSB JKPSI Set-D OMR questions with the official JKSSB answer-key selections and detailed explanations. Use the second tab for a separate original full-syllabus practice set.",
  },
  {
    question: "How is the score calculated for each paper?",
    answer:
      "Both papers use +2 marks for a correct answer and -0.50 marks for an incorrect answer. Unanswered questions receive no penalty, and each 100-question paper has a maximum score of 200.",
  },
  {
    question: "Which subjects can I filter in the official and practice papers?",
    answer:
      "Use the subject filters for Reasoning, General Awareness, Quantitative Aptitude, English, Mathematical Abilities, or Computer Proficiency. The displayed count for each subject updates to match the currently selected paper.",
  },
  {
    question: "Can I view explanations or reset my answers?",
    answer:
      "Choose an option to see immediate answer feedback, or use Show Explanation to review the solution. Select Reset in the score bar to clear answers and explanation states.",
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
      name: "Solved Practice Questions",
      item: "https://www.rankdon.in/jkssb-jkpsi-previous-year-questions",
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

export const Route = createFileRoute("/jkssb-jkpsi-previous-year-questions")({
  component: JkssbJkpsiPreviousYearQuestionsPage,
  head: () => ({
    meta: [
      { title: "JKPSI 29 Nov 2026 Solved Question Paper & Answer Key (100 MCQs)" },
      {
        name: "description",
        content:
          "Attempt the official 29 November 2026 JKSSB Sub-Inspector (JKPSI) Set-D solved question paper with official JKSSB answers, detailed explanations, +2 / -0.50 scoring, and 100 practice MCQs.",
      },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.rankdon.in/jkssb-jkpsi-previous-year-questions",
      },
    ],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(breadcrumbSchema) },
      { type: "application/ld+json", children: JSON.stringify(faqSchema) },
    ],
  }),
});

function JkssbJkpsiPreviousYearQuestionsPage() {
  const [activePaper, setActivePaper] = useState<PaperSelection>("official");
  const [activeSubject, setActiveSubject] = useState<SubjectFilter>("All");
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [revealedExplanations, setRevealedExplanations] = useState<Record<number, boolean>>({});

  const activeQuestions =
    activePaper === "official" ? JKSSB_JKPSI_2026_OFFICIAL_PYQS : JKSSB_JKPSI_PRACTICE_MCQS;
  const visibleQuestions =
    activeSubject === "All"
      ? activeQuestions
      : activeQuestions.filter((question) => question.subject === activeSubject);
  const subjectCounts = Object.fromEntries(
    subjects.map((subject) => [
      subject,
      activeQuestions.filter((question) => question.subject === subject).length,
    ]),
  ) as Record<(typeof subjects)[number], number>;
  const questionKey = (questionId: number) =>
    activePaper === "official" ? questionId : questionId + 100;
  const answeredQuestions = activeQuestions.filter((question) =>
    isValidOptionIndex(selectedAnswers[questionKey(question.id)], question.options),
  );
  const attemptedCount = answeredQuestions.length;
  const correctCount = answeredQuestions.reduce(
    (score, question) =>
      score + (selectedAnswers[questionKey(question.id)] === question.correctIndex ? 1 : 0),
    0,
  );
  const wrongCount = attemptedCount - correctCount;
  const netScore = correctCount * 2 - wrongCount * 0.5;

  const answerQuestion = (question: JkpsiQuestion, optionIndex: number) => {
    if (!isValidOptionIndex(optionIndex, question.options)) return;
    const key = questionKey(question.id);
    setSelectedAnswers((current) => ({ ...current, [key]: optionIndex }));
    setRevealedExplanations((current) => ({ ...current, [key]: true }));
  };

  const toggleExplanation = (questionId: number) => {
    const key = questionKey(questionId);
    setRevealedExplanations((current) => ({
      ...current,
      [key]: current[key] !== true,
    }));
  };

  const resetPractice = () => {
    setSelectedAnswers((current) => {
      const next = { ...current };
      for (const question of activeQuestions) delete next[questionKey(question.id)];
      return next;
    });
    setRevealedExplanations((current) => {
      const next = { ...current };
      for (const question of activeQuestions) delete next[questionKey(question.id)];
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
          Attempt the Timed JKPSI CBT Mock Test (+2 / -0.50 Marking) →
        </a>
      </div>
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,_rgba(34,211,238,0.2),_transparent_40%),radial-gradient(circle_at_15%_80%,_rgba(37,99,235,0.2),_transparent_38%)]" />
        <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
          <div className="max-w-4xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-300/10 px-4 py-2 text-sm font-semibold text-cyan-200">
              <MonitorCheck className="size-4" />
              {activePaper === "official"
                ? "Official JKSSB JKPSI OMR Paper · Set-D · 29 November 2026"
                : "100 Syllabus-Aligned JKPSI Practice MCQs"}
            </p>
            <h1 className="mt-7 font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              JKSSB Sub-Inspector (JKPSI) 29 Nov 2026 Solved Paper &amp; PYQ Bank
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
              {activePaper === "official"
                ? "Review the official 29 November 2026 JKSSB JKPSI Set-D OMR paper and answer key. Attempt each item for instant feedback, then study the detailed explanation."
                : "Practise original questions across all six JKPSI sections. Select an answer for instant feedback, then review the worked explanation to strengthen accuracy and exam technique."}
            </p>
            <p className="mt-7 rounded-xl border border-white/10 bg-white/5 px-5 py-4 text-sm font-semibold leading-6 text-cyan-100 sm:text-base">
              100 Questions <span className="px-1 text-cyan-400">|</span> 200 Marks{" "}
              <span className="px-1 text-cyan-400">|</span> +2 Correct{" "}
              <span className="px-1 text-cyan-400">|</span> -0.50 Incorrect
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white text-slate-800">
        <div className="mx-auto max-w-6xl px-6 py-12 sm:px-8 lg:px-10 lg:py-16">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-700">
              Subject-wise practice
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold">
              JKPSI Solved MCQs &amp; Previous-Paper Patterns
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              {activePaper === "official"
                ? "This tab presents the 29 November 2026 official JKSSB JKPSI Set-D paper and answer key. Score using +2 for a correct answer and -0.50 for an incorrect answer; unanswered questions receive no penalty."
                : "This is an original full-syllabus practice set, not a verbatim reproduction of an official past paper. Score using +2 for a correct answer and -0.50 for an incorrect answer; unanswered questions receive no penalty."}
            </p>
          </div>

          <div
            className="mt-8 flex flex-col gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-2 sm:flex-row"
            role="tablist"
            aria-label="Choose a JKPSI question paper"
          >
            <button
              id="jkpsi-official-paper-tab"
              type="button"
              role="tab"
              aria-selected={activePaper === "official"}
              aria-controls="jkpsi-question-bank"
              onClick={() => setActivePaper("official")}
              className={`flex-1 rounded-xl px-4 py-3 text-left text-sm font-bold transition focus:outline-none focus:ring-2 focus:ring-cyan-300 ${
                activePaper === "official"
                  ? "bg-cyan-700 text-white shadow-sm"
                  : "text-slate-700 hover:bg-white"
              }`}
            >
              29 Nov 2026 Official Paper (Set-D, 100 Qs)
            </button>
            <button
              id="jkpsi-practice-paper-tab"
              type="button"
              role="tab"
              aria-selected={activePaper === "practice"}
              aria-controls="jkpsi-question-bank"
              onClick={() => setActivePaper("practice")}
              className={`flex-1 rounded-xl px-4 py-3 text-left text-sm font-bold transition focus:outline-none focus:ring-2 focus:ring-cyan-300 ${
                activePaper === "practice"
                  ? "bg-cyan-700 text-white shadow-sm"
                  : "text-slate-700 hover:bg-white"
              }`}
            >
              Full-Syllabus Practice Set (100 Qs)
            </button>
          </div>

          <div
            className="mt-8 flex flex-wrap gap-2"
            role="group"
            aria-label="Filter questions by subject"
          >
            <button
              key="All"
              type="button"
              aria-pressed={activeSubject === "All"}
              onClick={() => setActiveSubject("All")}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-cyan-300 ${
                activeSubject === "All"
                  ? "border-cyan-700 bg-cyan-700 text-white shadow-sm"
                  : "border-slate-200 bg-white text-slate-700 hover:border-cyan-300 hover:bg-cyan-50"
              }`}
            >
              All ({activeQuestions.length})
            </button>
            {subjects.map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={activeSubject === value}
                onClick={() => setActiveSubject(value)}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-cyan-300 ${
                  activeSubject === value
                    ? "border-cyan-700 bg-cyan-700 text-white shadow-sm"
                    : "border-slate-200 bg-white text-slate-700 hover:border-cyan-300 hover:bg-cyan-50"
                }`}
              >
                {value} ({subjectCounts[value]})
              </button>
            ))}
          </div>

          <div
            className="sticky top-0 z-20 mt-5 flex flex-wrap items-center justify-between gap-3 border-y border-cyan-100 bg-cyan-50/95 px-4 py-3 shadow-sm backdrop-blur sm:px-5"
            aria-live="polite"
          >
            <div className="grid flex-1 grid-cols-2 gap-3 text-sm sm:grid-cols-4">
              <ScoreItem
                label="Attempted"
                value={`${attemptedCount} / ${activeQuestions.length}`}
              />
              <ScoreItem label="Correct" value={String(correctCount)} />
              <ScoreItem label="Wrong" value={String(wrongCount)} />
              <ScoreItem
                label="Net Score"
                value={`${netScore.toFixed(2)} / ${activeQuestions.length * 2}`}
              />
            </div>
            <button
              type="button"
              onClick={resetPractice}
              className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-cyan-500 hover:text-cyan-800 focus:outline-none focus:ring-2 focus:ring-cyan-300"
            >
              <RotateCcw className="size-4" />
              Reset
            </button>
          </div>

          <div
            id="jkpsi-question-bank"
            role="tabpanel"
            aria-labelledby={
              activePaper === "official" ? "jkpsi-official-paper-tab" : "jkpsi-practice-paper-tab"
            }
            className="mt-6 space-y-5"
          >
            {visibleQuestions.map((question, index) => (
              <Fragment key={question.id}>
                <QuestionCard
                  question={question}
                  selectedAnswer={selectedAnswers[questionKey(question.id)]}
                  explanationOpen={revealedExplanations[questionKey(question.id)] === true}
                  onAnswer={answerQuestion}
                  onToggleExplanation={toggleExplanation}
                />
                {(index + 1) % 25 === 0 && <ConversionBanner />}
              </Fragment>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-cyan-100 bg-cyan-50/70 p-6 shadow-sm sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-8">
            <div>
              <h3 className="font-display text-xl font-bold text-slate-900">
                Ready to practise under real exam conditions?
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Take a timed JKPSI mock test with the 200-mark scheme and negative marking.
              </p>
            </div>
            <a
              href="/jkssb-jkpsi-mock-test"
              className={`${buttonClass} mt-5 shrink-0 bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-400/20 hover:bg-cyan-300 focus:ring-cyan-200 sm:mt-0`}
            >
              Attempt Full Mock Test
              <ArrowRight className="size-4" />
            </a>
          </div>
        </div>
      </section>

      <section className="bg-slate-100 text-slate-800">
        <div className="mx-auto max-w-4xl px-6 py-16 sm:px-8 lg:py-20">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-700">FAQs</p>
          <h2 className="mt-3 font-display text-3xl font-bold">JKPSI Practice Questions FAQs</h2>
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
              <ResourceLink href="/jkssb-jkpsi-mock-test">Mock Test</ResourceLink>
              <ResourceLink href="/jkssb-jkpsi-syllabus">
                Syllabus &amp; Topic Checklist
              </ResourceLink>
              <ResourceLink href="/jkssb-jkpsi-physical-test-cutoff">
                Physical Test &amp; Cutoff
              </ResourceLink>
            </nav>
          </div>
        </div>
      </section>
    </main>
  );
}

function ScoreItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</p>
      <p className="mt-0.5 font-display font-bold text-slate-900">{value}</p>
    </div>
  );
}

function QuestionCard({
  question,
  selectedAnswer,
  explanationOpen,
  onAnswer,
  onToggleExplanation,
}: {
  question: JkpsiQuestion;
  selectedAnswer: number | undefined;
  explanationOpen: boolean;
  onAnswer: (question: JkpsiQuestion, optionIndex: number) => void;
  onToggleExplanation: (questionId: number) => void;
}) {
  const hasSelectedAnswer = isValidOptionIndex(selectedAnswer, question.options);
  const revealCorrectAnswer = hasSelectedAnswer || explanationOpen;

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">
          Question {question.id}
        </span>
        <span className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-bold text-cyan-800">
          {question.subject}
        </span>
      </div>
      <h3 className="mt-4 font-display text-lg font-bold leading-7 text-slate-900">
        {question.question}
      </h3>
      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {question.options.map((option, index) => {
          const isSelected = hasSelectedAnswer && selectedAnswer === index;
          const isCorrect = question.correctIndex === index;
          const isRevealedCorrect = revealCorrectAnswer && isCorrect;
          const optionStyle = isSelected
            ? isCorrect
              ? "border-emerald-500 bg-emerald-50 text-emerald-900"
              : "border-rose-400 bg-rose-50 text-rose-900"
            : isRevealedCorrect
              ? "border-emerald-500 bg-emerald-50 text-emerald-900"
              : "border-slate-200 bg-white text-slate-700 hover:border-cyan-300 hover:bg-cyan-50";

          return (
            <button
              key={`${question.id}-${index}`}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onAnswer(question, index)}
              className={`flex items-start gap-3 rounded-xl border px-4 py-3 text-left text-sm leading-6 transition focus:outline-none focus:ring-2 focus:ring-cyan-300 ${optionStyle}`}
            >
              <span className="mt-0.5 shrink-0 font-bold">{String.fromCharCode(65 + index)}.</span>
              <span className="flex-1">{option}</span>
              {isSelected && isCorrect && <CheckCircle2 className="mt-1 size-4 shrink-0" />}
              {isSelected && !isCorrect && <XCircle className="mt-1 size-4 shrink-0" />}
              {!isSelected && isRevealedCorrect && (
                <CheckCircle2 className="mt-1 size-4 shrink-0" />
              )}
            </button>
          );
        })}
      </div>
      <button
        type="button"
        aria-expanded={explanationOpen}
        onClick={() => onToggleExplanation(question.id)}
        className="mt-4 inline-flex items-center gap-2 rounded-lg px-2 py-2 text-sm font-semibold text-cyan-800 transition hover:bg-cyan-50 focus:outline-none focus:ring-2 focus:ring-cyan-300"
      >
        {explanationOpen ? "Hide Explanation" : "Show Explanation"}
        <ChevronDown
          className={`size-4 transition-transform ${explanationOpen ? "rotate-180" : ""}`}
        />
      </button>
      {explanationOpen && (
        <div className="mt-3 rounded-xl border border-emerald-100 bg-emerald-50/70 p-4 text-sm leading-6 text-slate-700">
          <p className="font-bold text-emerald-900">
            Answer: {String.fromCharCode(65 + question.correctIndex)}.{" "}
            {question.options[question.correctIndex]}
          </p>
          <p className="mt-1">{question.explanation}</p>
        </div>
      )}
    </article>
  );
}

function isValidOptionIndex(
  index: number | undefined,
  options: readonly string[] | undefined,
): index is number {
  return (
    typeof index === "number" &&
    Number.isInteger(index) &&
    Array.isArray(options) &&
    index >= 0 &&
    index < options.length
  );
}

function ConversionBanner() {
  return (
    <aside className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-cyan-500 p-6 text-slate-950 shadow-sm sm:flex-row sm:items-center sm:p-7">
      <p className="font-display text-lg font-bold">
        Ready for a timed CBT with negative marking and a state-wide rank?
      </p>
      <a
        href="/jkssb-jkpsi-mock-test"
        className={`${buttonClass} shrink-0 bg-slate-950 text-white hover:bg-slate-800 focus:ring-slate-900`}
      >
        Attempt JKPSI Mock Test
        <ArrowRight className="size-4" />
      </a>
    </aside>
  );
}

function ResourceLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a className="text-white underline-offset-4 hover:text-cyan-200 hover:underline" href={href}>
      {children}
    </a>
  );
}
