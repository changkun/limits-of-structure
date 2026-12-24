---
status: done
synopsis: What kind of claim each of the main claims is, what it rests on, and which facts would overturn it.
---
# Appendix D: Claims and What They Rest On {#sec-claims}

As the preface says, the claims in this book are of four kinds: theorem, model, record and judgment. Those that support the answer of the book are listed here by kind. Claims made in the side topics are not included.

## Theorems {.unnumbered}

A theorem holds only for systems written with complete precision. The last column says what it does **not** show.

| Claim | See | What does not follow |
|---|---|---|
| Equivalence has several levels, each wider than the one before | @sec-eq-levels | That two fields “are really saying the same thing” |
| With another universal description language, the shortest description changes by at most a fixed number | @sec-co-saying | That two notations in everyday use are equally concise |
| Without lemmas, a proof can be too long to write down | @sec-co-lemmas | That every theorem gets a longer proof |
| Resolution needs exponential length for the pigeonhole principle, textbook rules only polynomial length | @sec-co-systems | That resolution is bad at other problems too |
| If only the vocabulary changes, or if only words that can be defined are added, proof lengths differ by at most a polynomial | @sec-co-vocabulary | That a change of rules or axioms, or added lemmas, makes no greater difference |
| Some sentences can be neither proved nor refuted from a set of axioms | @sec-li-unprovable | That a field has stalled because of Gödel’s theorem |
| Some concepts cannot be defined in a given vocabulary | @sec-li-undefinable | That the concept has no meaning |
| There are only three cases of extending a theory | @sec-li-extensions | That every change in a field belongs to one of them; withdrawing an old rule, for example, does not |
| A system that can change its answers gets beyond any fixed set of axioms, but does not know whether it has given its last answer | @sec-li-revising | That people are such systems |
| For sentences about natural numbers only, just as much can be proved with the axiom of choice as without it | @sec-eq-survive | That it does not matter which foundation is chosen |
| When the segments do not form a cycle, agreement in pairs means agreement as a whole; to agree means that on the shared parts exactly the same cases are allowed | @sec-in-cycles | That what does not conflict in pairs does not conflict as a whole; that a cycle always brings a contradiction |
| A conflict between two theories can always be stated in the words they share | @sec-in-interface | That the same holds for three or more, or that it can be known in advance which sentence it is |

## Models {.unnumbered}

The results of a model change with its assumptions. The last column names the assumption on which it depends most. A few of these are marked [theorem] in the text, because the step from the assumptions to the result has a strict proof. They are listed here because the assumptions themselves are simplified.

| Claim | See | Assumption it depends on most |
|---|---|---|
| Switching pays only when more than a certain share have switched | @sec-lk-threshold | Each side bears its own cost of translation |
| When everyone deals with everyone, the waiting time grows exponentially with the number of people; when people deal only with neighbors, it hardly grows | @sec-lk-contact | The threshold is below one half; above one half it does not spread among neighbors either |
| The cheaper translation is, the lower the threshold for switching | @sec-lk-threshold | The benefit of the new structure is larger than the cost of learning and shrinks more slowly than the cost of translation |
| Splitting a change into small steps can shorten the wait | @sec-wo-steps | The cost of translation between neighboring steps falls faster than the benefit |
| With too few people, skill is lost from generation to generation | @sec-to-loss | Everyone learns from the one best person |
| Groups with less contact find the right answer more often | @sec-wo-coexist | Few people, few data, and very little difference between the two practices |
| Building units first can be nearly two thousand times faster | @sec-inheritance | Finished units do not fall apart, the division into units is settled, and each part put in has a 1% chance of an interruption |
| Where things settle in the long run depends on the difference between the costs in the two directions; the size of the costs decides only how long it takes | @sec-lk-selection | The chance of changing falls with the cost by one and the same rule; around any loop the total cost is the same in both directions |
| People who know both structures block the new one when the cost of knowing both is moderate | @sec-lk-bilingual | Everyone deals only with the two beside them and gets the average benefit |
| An answer lasts only if the number of people told, times the square of the accuracy, is greater than 1 | @sec-in-passing | Mistakes are independent of one another, and nobody on the way can find them |
| If places may stall for one and the same reason, the chance of a general standstill cannot fall below a certain number, however many fields there are | @sec-cl-answer | There is a fixed chance that one and the same cause settles the fate of all of them |

## Records {.unnumbered}

| Claim | See | Weakness of the evidence |
|---|---|---|
| Bourbaki discussed categories, promised a chapter and did not publish one | [Preface](@@ROOT@@en/preface.html) | The minutes are internal documents, and joking in tone |
| After the licenses were loosened, new people and new topics entered research on the two kinds of mice | @sec-lk-barrier | Only one example; the exact figures come from the working paper of 2009 |
| After a star scientist dies, people from outside enter the field | @sec-lk-barrier | Only the life sciences, and only a small number of the most famous |
| Stellar parallax was solved by better instruments | @sec-to-instruments | The choice of star to measure also depended on ideas |
| At every step from asm.js to WebAssembly, those who switched first did not lose | @sec-wo-steps | Only one example, and a successful one |
| The deviation of Mercury’s perihelion was finally explained by a new theory | @sec-wo-signals | The same kind of signal had also led people to a planet that does not exist |
| The Riemann hypothesis has a proof, checked by programs | [Conclusion](@@ROOT@@en/conclusion.html#sec-cl-ai) | There are papers that write it out for human readers, and they have not been peer reviewed yet |
| Papers that use artificial intelligence cover a narrower range of topics | [Conclusion](@@ROOT@@en/conclusion.html#sec-cl-ai) | A correlation; the cause is not settled |

## Judgments {.unnumbered}

Judgments are the author’s own views. The last column names facts that would change the view of this book.

| Claim | See | What would overturn it |
|---|---|---|
| Most of what is called a breakthrough was the finding of something that could have been found before and was only too hard to find | @sec-limits | Someone counts them one by one and finds that most used new axioms, or concepts that the old vocabulary could not define |
| Bourbaki’s series of books stalled, and the people who wrote it did not | @sec-lk-bourbaki | The minutes show that the members’ own research was held back by it as well |
| An old structure is replaced by a new one mainly in four ways | @sec-waysout | Many fields changed their structure and none of the four ways was used |
| New building blocks show that a new structure has really been adopted | @sec-wo-ended | An acknowledged change of structure left nothing that can be used again and again |
| A structure that works in segments is easier to hand down | @sec-inheritance | A test by the method of @sec-in-limits finds that working in segments has nothing to do with survival |
| To see distinctions that the old words cannot make, the new word most often comes from another structure | @sec-wo-extensions | Someone counts them one by one and finds that most such words were proposed inside the field itself |
| That a structure has lasted long does not show that it is simple; it may only be cheap to change to and expensive to change back from | @sec-lk-selection | The costs of translation in both directions are measured for a number of cases, and what lasted turns out always to be the one with the shorter description |
| There is more than one way past a standstill, and for the whole to lock in, all of them would have to fail everywhere at once; this is worth worrying about when one and the same cause governs all places, or when every single place has great difficulty in leaving a standstill | [Conclusion](@@ROOT@@en/conclusion.html) | The [four kinds of facts](@@ROOT@@en/conclusion.html#sec-cl-counter) listed in the conclusion |
