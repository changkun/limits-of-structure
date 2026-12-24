# The Limits of Structure

A book on why human knowledge has not come to a stop inside one way of thinking.

Every field has a structure: the things it talks about, the methods it allows, and what it
counts as the same. A structure makes things visible, and it also sets what can be seen. The
longer people work inside one, the harder it is to leave. So why has knowledge as a whole
not locked itself in?

The book opens with Bourbaki, a group of mathematicians who set out to define structure
itself and then did not adopt category theory, the better language that some of their own
members helped to create. With examples from mathematics, logic, the history of science and
economics it asks when two structures are the same, why equal ones differ in effort, why
better ones often go unused, and how a standstill has ended. It needs some university
mathematics; chapter 0 covers the logic, computability and category theory it uses.

Published at https://changkun.de/limits-of-structure/. The Chinese edition is the original.

## Structure

A preface, a chapter 0 with the groundwork, eight chapters in three parts, a conclusion and
six appendices. A section marked as a side topic in its title can be skipped, and so can
chapter 0 by readers who know the material.

| Part | Chapters |
|---|---|
| Groundwork | 0 Sets, proof, computation and arrows |
| Comparing structures | 1 What a structure is, 2 Equivalence, 3 Cost |
| Why knowledge stands still | 4 Limits, 5 Cognition and tools, 6 Lock-in |
| Breaking out and passing on | 7 Four ways out, 8 What survives |
| Appendices | A Terms, B Theorems, C Models, D Kinds of claim, E Researchers, F Derivations |

Each main claim carries a mark that says what kind it is: a theorem, the result of a model,
a historical fact, or the author's judgment.

## Working on the book

Node.js 24.2 or later, and [bookkit](https://github.com/changkun/bookkit), the engine that
builds the site, checked out beside this repository (`../bookkit`, at the commit
`book.config.ts` names, with `npm ci` run in it).

```bash
npm install
make dev      # http://localhost:4400, rebuilds on change
make build    # strict build into _site/
make test     # type check and the tests of the arithmetic behind the figures
make deploy   # build from the last commit, check in a browser, publish
```

## Layout

- `zh/`, `en/`: the text of each edition, one Markdown file per chapter at the same path in
  both, ordered by `book.yml`. A change to one belongs in the other in the same commit.
- `refs/book.bib`: the works cited. The fields `about` and `about-en` are the note shown
  under a reference. `en.bib` repeats, under `<key>-en`, the entries that hold Chinese.
- `src/figures/`: the figures, one TypeScript module each, rendered to SVG at build time.
  `src/sim/` holds the arithmetic behind them, tested in `test/`.
- `src/cover.ts`, `src/styles/`, `src/hooks.ts`: the cover, the styles this book adds, and
  the points where the build calls into the book.
- `tools/`: `check_text.py` (wording and leftovers the build does not catch), `lastline.ts`
  (no wrapped block ends in a line of one character) and `parity.py` (a page and its
  translation agree in headings, references, citations, formulas and tables).

## License

The text is under [CC BY-NC-SA 4.0](LICENSE-TEXT), the code under the [MIT License](LICENSE).
