"use client";

// Seznam cvičení lekce: OpenCard (textová odpověď) a ProgrammingCard (kód
// s kontrolou řešení, viz exercise-code.tsx).

import { useState } from "react";
import { useEduLang } from "../i18n";
import { Icon } from "./icon";
import { ProgrammingCard, type ProgrammingExercise } from "./exercise-code";

export interface Exercise {
  id: string;
  type?: string;
  title: string;
  task?: string;
  description?: string;
  hint?: string;
  keywords?: string[];
  modelSolution?: string;
  xp?: number;
  [key: string]: unknown;
}

interface ExerciseListProps {
  exercises: Exercise[];
  completedIds?: string[];
  onComplete?: (id: string) => void;
}

// ─── Otevřené cvičení ───
export function OpenCard({
  exercise,
  index,
  completed,
  onComplete,
}: {
  exercise: Exercise;
  index: number;
  completed: boolean;
  onComplete?: () => void;
}) {
  const { t } = useEduLang();
  const [answer, setAnswer] = useState("");
  const [checked, setChecked] = useState(completed);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  const keywords = exercise.keywords || [];
  const matched = keywords.filter((kw) => answer.toLowerCase().includes(kw.toLowerCase()));
  const hasKeywords = keywords.length > 0;
  const isGoodMatch = hasKeywords && matched.length >= Math.ceil(keywords.length / 2);
  const done = completed || checked;
  const canCheck = answer.trim().length > 0;

  return (
    <div className="glass glow-border overflow-hidden rounded-xl border border-[var(--color-glass-border)]">
      <div className="p-6 pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-vv-green/15 text-vv-green text-xs font-semibold">{index}</span>
            <h4 className="text-sm font-medium text-[var(--color-text-primary)]">{exercise.title}</h4>
          </div>
          {done ? <Icon name="check-circle-2" className="h-4 w-4 text-vv-green" /> : null}
        </div>
      </div>
      <div className="px-6 pb-6 space-y-4">
        <div className="space-y-2">
          <p className="text-sm font-medium text-[var(--color-text-primary)]">{exercise.task || ""}</p>
          <p className="text-sm text-[var(--color-text-secondary)] leading-6">{exercise.description || ""}</p>
        </div>
        {!checked ? (
          <div className="space-y-3">
            <textarea
              rows={4}
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              className="w-full rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-input-bg)] px-3 py-2 text-sm text-[var(--color-foreground)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:ring-2 focus:ring-vv-green/50 resize-y"
              placeholder={t("exercise.typeAnswer")}
            />
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={!canCheck}
                onClick={() => {
                  setChecked(true);
                  onComplete?.();
                }}
                className="gap-2 inline-flex items-center rounded-md px-4 py-2 text-sm font-medium bg-vv-green text-white hover:bg-vv-green-dim disabled:opacity-50 disabled:pointer-events-none transition-colors"
              >
                <Icon name="check-circle-2" className="h-4 w-4" />
                {t("exercise.check")}
              </button>
              {exercise.hint ? (
                <button
                  type="button"
                  onClick={() => setShowHint((v) => !v)}
                  className="gap-1 inline-flex items-center rounded-md px-3 py-1.5 text-sm text-[var(--color-muted)] hover:text-[var(--color-foreground)] transition-colors"
                >
                  <Icon name="lightbulb" className="h-4 w-4" />
                  {showHint ? t("exercise.hideHint") : t("exercise.hint")}
                </button>
              ) : null}
            </div>
            {showHint && exercise.hint ? (
              <div className="rounded-lg border border-vv-green/20 bg-vv-green/5 p-3 text-sm text-vv-green-dim leading-6">
                <Icon name="lightbulb" className="inline h-4 w-4 mr-1 mb-0.5" />
                {exercise.hint}
              </div>
            ) : null}
          </div>
        ) : (
          <div className="space-y-4">
            <div className={`rounded-lg border p-3 text-sm leading-6 ${isGoodMatch || !hasKeywords ? "border-vv-green/20 bg-vv-green/5 text-vv-green-dim" : "border-warning/20 bg-warning/5 text-warn-text"}`}>
              {isGoodMatch ? (
                <>
                  <Icon name="check-circle-2" className="inline h-4 w-4 mr-1 mb-0.5" />
                  {t("exercise.completed")}. {matched.length}/{keywords.length} {t("exercise.keywordsFound")}.
                </>
              ) : !hasKeywords ? (
                <>
                  <Icon name="check-circle-2" className="inline h-4 w-4 mr-1 mb-0.5" />
                  {t("exercise.completed")}. {t("exercise.showSolution")}.
                </>
              ) : (
                <>
                  {t("exercise.notCompleted")}. {matched.length}/{keywords.length} {t("exercise.keywordsFound")}.
                </>
              )}
            </div>
            {exercise.modelSolution ? (
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => setShowSolution((v) => !v)}
                  className="gap-1 inline-flex items-center rounded-md px-3 py-1.5 text-sm text-[var(--color-muted)] hover:text-[var(--color-foreground)] transition-colors"
                >
                  <Icon name="eye" className="h-4 w-4" />
                  {showSolution ? t("exercise.hideSolution") : t("exercise.showSolution")}
                </button>
                {showSolution ? (
                  <div className="rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-input-bg)] p-4 text-sm text-[var(--color-text-secondary)] leading-6 whitespace-pre-wrap">
                    {exercise.modelSolution}
                  </div>
                ) : null}
              </div>
            ) : null}
            <div className="flex items-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  setChecked(false);
                  setShowSolution(false);
                  setAnswer("");
                }}
                className="gap-1 inline-flex items-center rounded-md px-3 py-1.5 text-sm text-[var(--color-muted)] hover:text-[var(--color-foreground)] transition-colors"
              >
                <Icon name="rotate-ccw" className="h-4 w-4" />
                {t("quiz.retry")}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function ExerciseList({
  exercises,
  completedIds = [],
  onComplete,
}: ExerciseListProps) {
  const { t } = useEduLang();
  if (!exercises || exercises.length === 0) return null;
  const completedSet = new Set(completedIds);

  return (
    <div className="mt-8 space-y-6 max-w-3xl mx-auto px-6">
      <div className="flex items-center gap-2 mb-2">
        <Icon name="dumbbell" className="h-4 w-4 text-vv-green" />
        <h3 className="text-sm font-medium text-[var(--color-text-primary)]">{t("lesson.exercises")}</h3>
        <span className="text-xs text-[var(--color-muted)]">
          {completedIds.length}/{exercises.length} {t("exercise.completed").toLowerCase()}
        </span>
      </div>
      {exercises.map((ex, i) => {
        const onCompleteOne = () => onComplete?.(ex.id);
        if (ex.run) {
          return (
            <ProgrammingCard
              key={ex.id}
              exercise={ex as ProgrammingExercise}
              index={i + 1}
              completed={completedSet.has(ex.id)}
              onComplete={onCompleteOne}
            />
          );
        }
        return (
          <OpenCard
            key={ex.id}
            exercise={ex}
            index={i + 1}
            completed={completedSet.has(ex.id)}
            onComplete={onCompleteOne}
          />
        );
      })}
    </div>
  );
}