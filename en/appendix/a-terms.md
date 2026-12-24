---
status: done
synopsis: What the terms in this book mean and where they are explained.
---
# Appendix A: Terms {#sec-terms}

The terms are arranged by topic, and the first table follows the order of @sec-basics. The names are those common in the literature. “This book” marks a use that belongs to this book.

:::: {.table title="Sets, proof and computation"}
| Term | Meaning | See |
|---|---|---|
| correspondence, also function or map | Assigns to each element of one set exactly one element of another | @sec-ba-sets |
| equivalence relation | A relation of “counting as the same”: each thing counts as the same as itself, the two sides can be exchanged, and it carries over from one pair to the next | @sec-ba-sets |
| automorphism | A rearrangement that moves the elements to other places and yet preserves everything that was laid down | @sec-ba-sets |
| vocabulary, also language or signature | The names, operations and relations that a theory may use | @sec-ba-proof |
| first-order | “For every” and “there is” cover single things only, and not sets of things | @sec-ba-proof |
| proof | A finite series of sentences, each of which is an axiom or is obtained from earlier sentences by the rules | @sec-ba-proof |
| consistent | Unable to prove both a sentence and its negation | @sec-ba-proof |
| independent | Can be neither proved nor refuted | @sec-ba-proof |
| completeness theorem | A sentence that is true in every model can always be proved | @sec-ba-models |
| compactness | If every finite selection of the axioms has a model, then all the axioms together have a model | @sec-ba-models |
| definition, also explicit definition | Lays down that the meaning of a new word is that of a certain statement written in old words | @sec-ba-definitions |
| decidable | There is a program that stops for every question and gives the right answer | @sec-ba-computing |
| can be listed, also computably enumerable | There is a program that writes out the things in question one by one, and each of them appears sooner or later | @sec-ba-computing |
| Turing machine | The simple kind of computer that Turing imagined, which reads and writes on a paper tape square by square | @sec-li-revising |
| incompleteness theorems | For a system that is consistent, has axioms that can be checked, and contains basic arithmetic, there are always sentences it can neither prove nor refute, and it cannot prove its own consistency either | @sec-ba-self |
| Löb’s theorem | A system that can prove “if I have proved A, then A holds” can already prove A | @sec-ba-self |
| natural transformation | An operation between two functors that is the same for every object | @sec-ba-arrows |
| universal property | Characterizes an object by the condition “between it and everything that meets the same requirement there is exactly one arrow” | @sec-ba-arrows |
| Yoneda lemma | An object is determined by all the arrows it receives, and at most the name can differ | @sec-ba-arrows |
::::

:::: {.table title="Structure and equivalence"}
| Term | Meaning | See |
|---|---|---|
| structure (this book) | Settled by three things: which objects there are, which operations are allowed, what counts as the same | @sec-st-three |
| isomorphism | A perfect match after a change of names | @sec-st-same |
| mother structures | The three basic structures listed by Bourbaki: algebraic, order and topological | @sec-st-bourbaki |
| arrow, also morphism | A connection from one object to another | @sec-st-category |
| category | Objects and arrows; arrows can be joined, joining is associative, and every object has an arrow that “does nothing” | @sec-st-category |
| functor | Exchanges the objects and arrows of one category, all together, for those of another, keeps joined arrows joined, and keeps “doing nothing” | @sec-ba-arrows |
| theory | A set of sentences written in a fixed vocabulary | @sec-eq-theories |
| model | A concrete thing that satisfies a theory; in its other sense, a simplified situation in which conclusions follow from assumptions, marked [model] in this book | @sec-eq-theories |
| definitional equivalence | New relations and operations are defined in the old vocabulary, and a round trip leads back to the start | @sec-eq-levels |
| Morita equivalence | Beyond definitional equivalence, new kinds of objects may be made from old ones | @sec-eq-morita |
| categorical equivalence | The arrows between the models of two theories match completely | @sec-eq-categorical |
| bi-interpretation | Two theories interpret each other, and both round trips lead back to the start; several old objects may stand for one new object | @sec-eq-weaker |
| consistency strength | Compares two theories: if one does not contradict itself, can it be shown by very elementary means that the other does not either | @sec-eq-weaker |
| univalence axiom | Two types are equal exactly when they are equivalent | @sec-eq-univalence |
::::

:::: {.table title="Cost and limits"}
| Term | Meaning | See |
|---|---|---|
| cost of translation (this book) | The effort of rewriting something from one structure into another | @sec-co-translation |
| shortest description, also Kolmogorov complexity (its length) | The shortest program that prints a given string of symbols | @sec-co-saying |
| lemma, also cut | A result proved first and then used again and again | @sec-co-lemmas |
| extension (this book) | Adding axioms or new words to a theory; there are only three cases | @sec-li-extensions |
| interpolation theorem | If A implies B, there is always a sentence in between that uses only words shared by both | @sec-pf-interface |
| diagonal argument | Changes the diagonal of a table cell by cell, which gives a row that is not in the table | @sec-li-diagonal |
| experimental logic | A system whose axioms can be added and can also be withdrawn | @sec-li-revising |
| resolution | A method of proof with a single rule, in which every line in between is a sentence joined by “or” | @sec-co-systems |
| polynomial, exponential | Two speeds of growth with the size $n$ of the problem: like a fixed power of $n$, or like some number to the power $n$ | @sec-co-systems |
| NP problem | A problem whose answers are easy to check; the hardest of them are generally believed to have no fast method | @sec-co-finding |
| proof assistant | A program that checks a proof step by step, such as Lean | @sec-cl-ai |
| universal construction | The most economical thing that meets a requirement; every other one can be obtained from it in exactly one way | @sec-co-bourbaki |
| adjoint functors | A kind of question on one side can always be exchanged for a kind of question on the other, with exactly the same answers | @sec-ba-arrows |
| continuum hypothesis | There is no size between the infinity of the natural numbers and that of the real numbers | @sec-li-unprovable |
::::

:::: {.table title="Standstill and breakthrough"}
| Term | Meaning | See |
|---|---|---|
| standstill, also stagnation | A field has not adopted a new structure for a long time; says nothing about the cause | @sec-lk-conditions |
| lock-in | There is a better structure, people know it is better, and switching together would pay, and yet they have not switched | @sec-lk-conditions |
| adoption threshold | Switching pays only if more than this share of the others have switched | @sec-lk-threshold |
| coordination problem | A situation in which agreeing with others is itself a benefit | @sec-lk-coordination |
| long-run shares, also stationary distribution | How the time is divided among the states once enough time has passed | @sec-ba-chance |
| hysteresis | The conditions are restored, and the situation is not | @sec-lk-hysteresis |
| structural stability | A slight disturbance does not change the overall picture of a system | @sec-lk-hysteresis |
| interface (this book) | The place where parts meet; for two theories, the words they share | @sec-in-interface |
| natural experiment | Compares the situation before and after a change that came from outside | @sec-lk-barrier |
| stellar parallax | The small shift in the apparent position of a nearby star as the Earth goes around the Sun | @sec-to-instruments |
| bootstrapping | Making oneself by means of oneself | @sec-wo-inside |
| building block (this book) | A part that can be used again and again; it makes the existing content shorter to write, or makes it possible to tell apart what could not be told apart before | @sec-wo-ended |
::::
