// The colours this book gives fixed jobs, the same in every figure.
import { C } from "bookkit/figures/lib/theme.ts";

export const R = {
  old: C.c2,    // the structure in use
  next: C.c6,   // the structure that would replace it
  mark: C.c5,   // the reader's own setting, and what the sentence above the plot reports
  other: C.c1,  // a second case set beside the first
} as const;
