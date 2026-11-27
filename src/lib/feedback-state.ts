import { useCallback, useState } from "react";
import { feedback as sampleFeedback } from "@/content/demo/today";
import { demoStorageKeys } from "@/lib/demo-storage";

const STORAGE_KEY = demoStorageKeys.feedback;

export type FeedbackRating = 1 | 2 | 3;
export type FeedbackFrom = "Parent" | "Tutor";

export type FeedbackNote = {
  id: string;
  from: FeedbackFrom;
  when: string;
  text: string;
  rating: FeedbackRating;
};

const seedRatings: readonly FeedbackRating[] = [2, 3, 1];

export const seedNotes: FeedbackNote[] = sampleFeedback.map((note, index) => ({
  id: note.id,
  from: "Parent",
  when: note.when,
  text: note.text,
  rating: seedRatings[index] ?? 2,
}));

function isRating(value: unknown): value is FeedbackRating {
  return value === 1 || value === 2 || value === 3;
}

function isFrom(value: unknown): value is FeedbackFrom {
  return value === "Parent" || value === "Tutor";
}

function isNote(value: unknown): value is FeedbackNote {
  if (!value || typeof value !== "object") return false;
  const note = value as Partial<FeedbackNote>;
  return (
    typeof note.id === "string" &&
    isFrom(note.from) &&
    typeof note.when === "string" &&
    typeof note.text === "string" &&
    isRating(note.rating)
  );
}

function loadNotes(): FeedbackNote[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return seedNotes;
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return seedNotes;
    const notes = parsed.filter(isNote);
    return notes.length > 0 ? notes : seedNotes;
  } catch {
    return seedNotes;
  }
}

function saveNotes(notes: FeedbackNote[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  } catch {
    // The new note still shows for this visit if storage is blocked.
  }
}

export function useFeedback() {
  const [notes, setNotes] = useState<FeedbackNote[]>(loadNotes);

  const add = useCallback(
    (input: { from: FeedbackFrom; text: string; rating: FeedbackRating }) => {
      const note: FeedbackNote = {
        id:
          typeof crypto !== "undefined" && "randomUUID" in crypto
            ? crypto.randomUUID()
            : `note-${Date.now()}`,
        from: input.from,
        when: "Just added",
        text: input.text,
        rating: input.rating,
      };
      setNotes((current) => {
        const next = [note, ...current];
        saveNotes(next);
        return next;
      });
    },
    [],
  );

  return { notes, add };
}

export const ratingLabel: Record<FeedbackRating, string> = {
  1: "Try again",
  2: "Getting there",
  3: "Clear",
};
