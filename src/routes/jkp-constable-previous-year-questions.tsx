import { createFileRoute } from "@tanstack/react-router";
import { Fragment, useState } from "react";
import { ArrowRight, CheckCircle2, ChevronDown, MonitorCheck, XCircle } from "lucide-react";
import { JKP_CONSTABLE_2024_PYQS, type PyqQuestion } from "../data/jkp-constable-2024-pyq";

const subjects = [
  "All",
  "General English",
  "India GK",
  "J&K GK",
  "Numerical & Reasoning",
  "Computers",
] as const;
type SubjectFilter = (typeof subjects)[number];

const questions: PyqQuestion[] = JKP_CONSTABLE_2024_PYQS;

const faqs = [
  {
    question: "Are JKSSB JKP Constable previous year questions repeated?",
    answer:
      "Exact questions may or may not repeat. Reviewing previous and memory-based questions helps identify recurring topics and question styles, but candidates should prepare the full syllabus.",
  },
  {
    question: "Which subjects carry the highest weightage in JKP Constable PYQs?",
    answer:
      "In the stated 100-mark pattern, General English, GK and Current Affairs – India, and Numerical & Reasoning Ability carry 25 marks each. Basic Concepts of Computers carries 15 marks and J&K GK carries 10 marks.",
  },
  {
    question: "How many PYQs should I solve before taking full mock tests?",
    answer:
      "There is no fixed number. Practise enough topic-wise questions to understand the concepts and review mistakes, then use full timed mocks to build exam pacing and accuracy.",
  },
  {
    question: "Where can I attempt full-length JKP Constable CBT mocks online?",
    answer:
      "You can attempt JKP Constable computer-based mock tests on Rankdon. Use the timed test to practise pacing and review your performance after submission.",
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
      name: "Previous Year Questions",
      item: "https://www.rankdon.in/jkp-constable-previous-year-questions",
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

export const Route = createFileRoute("/jkp-constable-previous-year-questions")({
  component: JkpConstablePreviousYearQuestionsPage,
  head: () => ({
    meta: [
      { title: "JKP Constable Previous Year Questions & PYQs – Rankdon" },
      {
        name: "description",
        content:
          "Practice JKP Constable previous year questions and important JKSSB MCQs with answers and explanations. Attempt full timed CBT mocks free.",
      },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://www.rankdon.in/jkp-constable-previous-year-questions",
      },
    ],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(breadcrumbSchema) },
      { type: "application/ld+json", children: JSON.stringify(faqSchema) },
    ],
  }),
});

function JkpConstablePreviousYearQuestionsPage() {
  const [activeSubject, setActiveSubject] = useState<SubjectFilter>("All");
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [revealedExplanations, setRevealedExplanations] = useState<Record<number, boolean>>({});
  const visibleQuestions =
    activeSubject === "All"
      ? questions
      : questions.filter((question) => question.subject === activeSubject);
  const answeredQuestions = questions.filter(
    (question) =>
      getCorrectIndex(question) !== undefined &&
      isValidOptionIndex(selectedAnswers[question.id], question.options),
  );
  const answeredCount = answeredQuestions.length;
  const correctCount = answeredQuestions.reduce(
    (score, question) =>
      score + (selectedAnswers[question.id] === getCorrectIndex(question) ? 1 : 0),
    0,
  );

  const answerQuestion = (question: PyqQuestion, optionIndex: number) => {
    if (!isValidOptionIndex(optionIndex, question.options)) return;
    setSelectedAnswers((current) => ({ ...current, [question.id]: optionIndex }));
  };

  const toggleExplanation = (questionId: number) => {
    setRevealedExplanations((current) => ({
      ...current,
      [questionId]: current[questionId] !== true,
    }));
  };

  const revealExplanation = (questionId: number) => {
    setRevealedExplanations((current) => ({ ...current, [questionId]: true }));
  };

  return (
    <main className="bg-slate-950 text-white">
      <div className="bg-cyan-400 px-6 py-3 text-center text-slate-950">
        <a
          href="/jkp-constable-mock-test"
          className="font-bold underline decoration-slate-950/40 underline-offset-4 hover:decoration-slate-950"
        >
          Attempt Timed 2-Hour CBT Mock (-0.25 Negative Marking) →
        </a>
      </div>
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,_rgba(34,211,238,0.2),_transparent_40%),radial-gradient(circle_at_15%_80%,_rgba(37,99,235,0.2),_transparent_38%)]" />
        <div className="mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:px-10 lg:py-28">
          <div className="max-w-4xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-300/10 px-4 py-2 text-sm font-semibold text-cyan-200">
              <MonitorCheck className="size-4" />
              Exam-Level Practice Bank
            </p>
            <h1 className="mt-7 font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              JKP Constable Previous Year Questions &amp; Solved MCQs (Set A)
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
              Analysing JKSSB question trends helps you recognise recurring concepts, choose
              efficient solving methods, and improve speed and accuracy. Practise these subject-wise
              memory-based questions, then test your pacing in a timed mock.
            </p>
            <div className="mt-8">
              <a
                href="/jkp-constable-mock-test"
                className={`${buttonClass} bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-400/20 hover:bg-cyan-300 focus:ring-cyan-200`}
              >
                Switch to Timed Full Mock Test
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
              Subject-wise practice
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold">
              JKP Constable PYQs &amp; Important MCQs
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Select an answer to check it instantly, or reveal the answer and explanation for
              revision. These are PYQ-style and memory-based practice questions, not guaranteed
              verbatim reproductions of official past papers.
            </p>
          </div>

          <div
            className="mt-8 flex flex-wrap gap-2"
            role="group"
            aria-label="Filter questions by subject"
          >
            {subjects.map((subject) => (
              <button
                key={subject}
                type="button"
                aria-pressed={activeSubject === subject}
                onClick={() => setActiveSubject(subject)}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-cyan-300 ${
                  activeSubject === subject
                    ? "border-cyan-700 bg-cyan-700 text-white shadow-sm"
                    : "border-slate-200 bg-white text-slate-700 hover:border-cyan-300 hover:bg-cyan-50"
                }`}
              >
                {subject}
              </button>
            ))}
          </div>

          <div
            className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-cyan-100 bg-cyan-50 px-5 py-4"
            aria-live="polite"
          >
            <p className="font-display text-base font-bold text-slate-900">
              Live score: {correctCount} correct out of {answeredCount} answered
            </p>
            <p className="text-sm font-medium text-slate-600">
              {answeredCount} of {questions.length} questions attempted
            </p>
          </div>

          <div className="mt-8 space-y-5">
            {visibleQuestions.map((question, index) => (
              <Fragment key={question.id}>
                <QuestionCard
                  question={question}
                  selectedAnswer={selectedAnswers[question.id]}
                  explanationOpen={revealedExplanations[question.id] === true}
                  onAnswer={answerQuestion}
                  onRevealExplanation={revealExplanation}
                  onToggleExplanation={toggleExplanation}
                  number={questions.indexOf(question) + 1}
                />
                {(index + 1) % 25 === 0 && <ConversionBanner />}
              </Fragment>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-cyan-100 bg-cyan-50/70 p-6 shadow-sm sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-8">
            <div>
              <h3 className="font-display text-xl font-bold text-slate-900">
                Ready for full-length practice?
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Attempt a timed JKP Constable CBT mock and review your performance.
              </p>
            </div>
            <a
              href="/jkp-constable-mock-test"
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
          <h2 className="mt-3 font-display text-3xl font-bold">JKP Constable PYQ FAQs</h2>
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
                href="/jkp-constable-physical-test-cutoff"
              >
                Physical Rules &amp; Cutoffs
              </a>
            </nav>
          </div>
        </div>
      </section>
    </main>
  );
}

function QuestionCard({
  question,
  selectedAnswer,
  explanationOpen,
  onAnswer,
  onRevealExplanation,
  onToggleExplanation,
  number,
}: {
  question: PyqQuestion;
  selectedAnswer: number | undefined;
  explanationOpen: boolean;
  onAnswer: (question: PyqQuestion, optionIndex: number) => void;
  onRevealExplanation: (questionId: number) => void;
  onToggleExplanation: (questionId: number) => void;
  number: number;
}) {
  const options: readonly string[] = Array.isArray(question.options) ? question.options : [];
  const correctIndex = getCorrectIndex(question);
  const hasSelectedAnswer = isValidOptionIndex(selectedAnswer, options);
  const revealCorrectAnswer = hasSelectedAnswer || explanationOpen;

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">
          Question {number}
        </span>
        <span className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-bold text-cyan-800">
          {question.subject}
        </span>
      </div>
      <h3 className="mt-4 font-display text-lg font-bold leading-7 text-slate-900">
        {question.question}
      </h3>
      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {options.map((option, index) => {
          const isSelected = hasSelectedAnswer && selectedAnswer === index;
          const isCorrect = correctIndex === index;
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
              key={option}
              type="button"
              aria-pressed={isSelected}
              onClick={() => {
                onAnswer(question, index);
                onRevealExplanation(question.id);
              }}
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
          {correctIndex === undefined ? (
            <p className="font-bold text-emerald-900">Correct answer unavailable.</p>
          ) : (
            <p className="font-bold text-emerald-900">
              Answer: {String.fromCharCode(65 + correctIndex)}.{" "}
              {options[correctIndex] ?? "Answer unavailable"}
            </p>
          )}
          <p className="mt-1">
            {typeof question.explanation === "string" && question.explanation.trim()
              ? question.explanation
              : "Explanation unavailable."}
          </p>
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

function getCorrectIndex(question: PyqQuestion): number | undefined {
  return isValidOptionIndex(question.correctIndex, question.options)
    ? question.correctIndex
    : undefined;
}

function ConversionBanner() {
  return (
    <aside className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-cyan-500 p-6 text-slate-950 shadow-sm sm:flex-row sm:items-center sm:p-7">
      <p className="font-display text-lg font-bold">
        Want real 2-hour exam pressure with -0.25 negative marking and state-wide rank?
      </p>
      <a
        href="/jkp-constable-mock-test"
        className={`${buttonClass} shrink-0 bg-slate-950 text-white hover:bg-slate-800 focus:ring-slate-900`}
      >
        Attempt Timed 2-Hour CBT Mock (-0.25 Negative Marking) →
      </a>
    </aside>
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
