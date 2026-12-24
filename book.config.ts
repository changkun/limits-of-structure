// What this book tells bookkit, the engine in a checkout beside this repository
// (../bookkit; its README documents every key). The structure of each edition is
// <lang>/book.yml; this file holds the rest.

import { existsSync } from "node:fs";
import { defineBook } from "bookkit/config.ts";
import { claims, englishRefs, footerAuthor, frameInContents, head, lines, outsideRefs, refNotes } from "./src/hooks.ts";

export default defineBook({
  bookkit: "716ef7d1ad06ba473e1a6e6ace50d7f9c2fdae01",
  // The Chinese edition is the original; the English one is built once it has a book.yml.
  editions: existsSync(new URL("./en/book.yml", import.meta.url)) ? ["zh", "en"] : ["zh"],
  original: "zh",
  cover: "src/cover.ts",
  css: ["src/styles/book-extra.css"],
  titleNumber: true,
  // A comma, a full stop or a parenthesis stays on the line of the formula it touches.
  math: { mark: 24 },
  tables: { keep: 8 },
  callouts: {
    // A result with a proof, told in plain words; the exact statement is in Appendix B.
    result: { label: "Result" },
  },
  i18n: {
    zh: {
      callout: { result: "定理大意" },
      pagerLabel: (kind: string, num: string, title: string, roman?: string) => {
        const PART = ["", "一", "二", "三", "四", "五"];
        const ROMAN = ["", "I", "II", "III", "IV", "V"];
        if (kind === "part") return `第${PART[ROMAN.indexOf(roman ?? "")] ?? roman}部分：${title}`;
        if (kind === "chapter") return `第 ${num} 章 ${title}`;
        return title;
      },
    },
    en: {
      callout: { result: "Result in words" },
      pagerLabel: (kind: string, num: string, title: string, roman?: string) => {
        if (kind === "part") return `Part ${roman}: ${title}`;
        if (kind === "chapter") return `Chapter ${num}: ${title}`;
        return title;
      },
    },
  },
  checks: { status: true, brief: false, translated: true },
  // Malachite, a mineral named by its color: links, and in figures the new structure.
  theme: {
    accent: "#1f6f4a", "accent-ink": "#17573a", "accent-soft": "#e7f2ec",
    dark: { accent: "#74c79c", "accent-ink": "#9bdab9", "accent-soft": "#183326" },
  },
  ogCss: { en: ".bc-sub { max-width: none; white-space: nowrap; font-size: 15px; }" }, // one line, as wide as the title
  header: { logo: "src/styles/logo.svg", repo: false },
  footer: {
    author: { name: "欧长坤", url: "https://changkun.de" },
    org: { name: "Latere AI", url: "https://latere.ai", mark: "src/styles/latere-mark.svg" },
    source: false,
  },
  hooks: [englishRefs(), footerAuthor({ en: "Changkun Ou" }), refNotes(), claims(), outsideRefs(), lines(), frameInContents(), head({
    zh: "每一套定义和方法都限制人能看到什么、做到什么。这本书讨论知识怎样停滞，又怎样走出停滞。",
    en: "Every set of definitions and methods limits what people can see and do with it. This book is about how knowledge stalls, and how it gets moving again.",
  })],
});
