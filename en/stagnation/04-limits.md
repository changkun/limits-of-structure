---
status: done
synopsis: There can be three reasons why a result cannot be reached inside a structure. There are also three cases of extending a theory, and each deals mainly with one of the reasons.
---
# Limits: Unprovable, Undefinable and Hard to Find {#sec-limits}

Start with three things that have nothing to do with one another.

First, rounding a decimal down to an integer. 3.7 becomes 3. For any integer $n$, “$n$ is at most 3.7” and “$n$ is at most 3” come to the same thing. The rounded result is the largest of the integers that are at most 3.7.

Second, “if” and “and”. From “it is raining and there is no umbrella” one can infer “you get wet”. From “it is raining” one can infer “if there is no umbrella, you get wet”. These two come to the same thing as well.

Third, take a set of letters and join them into words of every kind. Suppose all the words are to be matched with things of some kind that can also be joined, in such a way that joining is preserved. Then it is enough to say what each letter is matched with, and all the rest is settled by that.

The three have the same form: a kind of question on one side can always be exchanged for a kind of question on the other, with exactly the same answers. According to the historian of mathematics Corry, many examples like these were already well known in the 1930s [@corry1992]. Yet it was only in 1958 that Kan pointed out that they are all one concept, and gave it the name adjoint functors [@kan1958]. Today it is one of the most widely used concepts in category theory.

Mac Lane, looking back on this history, said that Bourbaki had missed it by very little. The universal construction they wrote down in 1948 was already very close, and they went no further. He gave several reasons: the war had interrupted research, few people worked on category theory at the time, and many distrusted anything too abstract. About Bourbaki he made two points in particular. One is that they avoided the language of categories, which made their formulation clumsy. The other is that they made their definition too general, so that a formula that should have been symmetric lost its symmetry [@maclane1998]. [record]

The examples were in plain view for more than twenty years, and nobody said what they had in common. What kind of “not seeing” is this?

## Three reasons why a result does not come {#sec-li-three}

Inside a structure, some results do not come for a long time. There are three reasons for this, and they are often lumped together.

:::: {.table #tbl-three-limits title="Three reasons why a result does not come"}
| Reason | Meaning | Examples | How to get it |
|---|---|---|---|
| Unprovable | It can be stated, but the axioms are not enough | The parallel axiom; the continuum hypothesis | Add axioms |
| Undefinable | The concept cannot be defined in the vocabulary | “Perpendicular”, when only points and lines are spoken of | Add vocabulary |
| Hard to find | It can be proved, or it can be defined, but nobody has found it | Adjoint functors; Fermat’s last theorem | Change the tools, change the wording, or wait |
::::

The first two are real limits: inside this structure no amount of effort helps. The third is a question of cost, and with enough effort the result can be had. The table is about a single sentence or a single concept. If the question is whether a whole class of problems has a uniform method of solution, there is a fourth case, which comes later. First, the three are taken one at a time. Then come the ways of adding something to a theory, and how they match the three reasons.

This chapter uses the words axiom, proof, model and definition in their exact senses. Readers who have not studied logic can first read the first six sections of @sec-basics.

## Unprovable {#sec-li-unprovable}

Euclid’s geometry has one axiom that is unlike the others: through a point off a line there is exactly one line parallel to it. Euclid’s own wording is more complicated than this, and it is not evident at a glance as the others are. From ancient Greece on, people tried to derive it from the other axioms. They tried for two thousand years and did not succeed.

In 1868 the Italian mathematician Beltrami gave a model from which the reason can be seen [@beltrami1868a]. Inside ordinary Euclidean geometry he built a small world: take the inside of a circle, call the chords of the circle “lines”, and lay down new ways of measuring lengths and angles. In this small world all the other axioms hold. Only this one fails: through a point off a given “line” there are infinitely many “lines” that do not meet it. @sec-waysout will come back to this.

If the parallel axiom could be derived from the other axioms, then it would have to hold wherever the other axioms hold. Here is a place where the other axioms hold and it does not. So it cannot be derived. [theorem]

For two thousand years the proof was not found, because there was no such proof to find.

Does this kind of unprovability come to an end? Can the axioms be completed, so that every sentence can be either proved or refuted? In 1931 Gödel proved that for systems that are rich enough they cannot [@godel1931]. In the form that Rosser later improved [@rosser1936], there are three conditions: the system does not contradict itself; its axioms and rules can be checked mechanically; and it can prove some basic facts about the addition and multiplication of natural numbers. For any system that meets these three conditions there is always a sentence about the natural numbers that it can neither prove nor refute. [theorem]

The idea of the proof can be told in one sentence. Inside the system Gödel writes a sentence that means “this sentence has no proof in this system”. Assume first that the system does not prove false sentences. If the sentence had a proof, the system would have proved a false sentence. So it has no proof, and therefore what it says is true. Its negation is false, so that has no proof either. Rosser used a more ingenious sentence, and then it is enough to assume that the system does not contradict itself. The difficulty is how to make a language that speaks only of numbers speak of its own proofs. For this Gödel invented a way of giving a number to every symbol and every string of symbols.

There are also sentences of this sort that do not have to speak of themselves. In 1878 Cantor proposed that between the infinity of the natural numbers and the infinity of the real numbers there is no other size. This is called the continuum hypothesis. Gödel and then Cohen proved that as long as the usual axioms of set theory do not contradict themselves, they can neither refute the continuum hypothesis nor prove it [@godel1938; @cohen1963]. [theorem]

Against this kind of limit there is only one remedy: add an axiom. Which one to add is a question the rules themselves do not answer.

## Undefinable {#sec-li-undefinable}

The second kind is harder to notice, because the question itself cannot be put.

Imagine a plane geometry that speaks only of points and lines, in which the only thing one can say is “this point is on this line”. With it one can say that two lines meet, that two lines are parallel, or that three points are on one line. Can one say that two lines are **perpendicular**?

No. Take a picture with points and lines drawn on it, and stretch it sideways to twice its width. Straight lines are still straight, points are still on the lines they were on, and parallel lines are still parallel. So any sentence written only with “the point is on the line” that was true before the stretching is still true after it. But a right angle that is drawn at a slant gets pulled out of shape. If there were a sentence that meant exactly “perpendicular”, it would have to be just as true after the stretching as before, and in fact it is not. So there is no such sentence. [theorem]

This argument can be used in many places: find a transformation that affects nothing in the vocabulary and yet changes some concept, and that concept cannot be expressed. @sec-structure said that a distinction that was not laid down cannot be seen. This is the exact meaning of that remark.

Such a transformation cannot always be found. There are concepts that cannot be expressed although no transformation shows it, and @sec-ba-definitions has an example with the natural numbers. In 1953 Beth proved that there is always a way when all the models of a theory are taken into account [@beth1953]. Let a first-order theory use some old words and one new word. If the new word cannot be defined by the old ones, then the theory must have two models in which everything the old words speak of is exactly the same and what the new word refers to is not. [theorem] So for a theory, “it cannot be expressed” has a clear meaning: the old words have taken two different situations for one. “First-order” means that “for every” and “there is” cover single things only, and not sets of things.

Inside one fixed model, too, there are concepts that cannot be expressed. The best-known example is Tarski’s theorem on truth [@tarski1936]. In the language that speaks of the natural numbers, one can give every sentence a number, and one can also say exactly “the sentence with such and such a number has a proof”. But one cannot say “the sentence with such and such a number is true”. If one could, one could write a sentence “this sentence is not true”, which could be neither true nor false. [theorem]

Against this kind of limit the vocabulary has to be enlarged. Add “perpendicular”, and geometry can speak of angles. Add “true”, and the result is a stronger language, which again has a “true” of its own that it cannot express.

## Hard to find {#sec-li-expensive}

In the third case nothing is wrong with the structure. The axioms are enough, the vocabulary is enough, and it is only that nobody has found the result.

Fermat’s last theorem is an example. Fermat wrote it in the margin of a book: for $n$ greater than 2, no positive integers satisfy $x^n + y^n = z^n$. A high school student can understand it. In 1995 Wiles published a proof, part of which was completed together with Taylor [@wiles1995; @taylor1995]. Counted from 1637, the year usually given, 358 years lay in between. The four color theorem says that with only four colors any map can be colored so that neighboring regions differ. It was proposed in 1852, and proved only in 1976, by Appel and Haken with the help of a computer [@appelhaken1977].

Someone may ask: if the proof exists, why not have a machine check all strings of symbols one by one, from short to long? In principle this always finds it. In practice, with 50 kinds of symbols, the sentences of length only 100 already number 50 to the power 100. Written out, this number has 170 digits, and it is far larger than the number of atoms in the observable universe.

So the search for a proof needs a direction, and the direction comes from concepts that already exist. The proof by Wiles used elliptic curves, modular forms and Galois representations, all of them concepts that took shape only in the 19th century or later. Fermat’s sentence did not change. What changed was which words were available around it. As @sec-cost showed, which conclusions can be used in between has an enormous effect on the length of a proof. Without these concepts those conclusions in between could not even have been stated, and even though a proof existed, hardly anyone could have found it. [judgment]

Adjoint functors belong to this kind too. They are a concept, so there is nothing to prove. The hard part is for someone to put it into words. A functor exchanges the objects and arrows of one category, all together, for those of another; @sec-ba-arrows has an example. Two functors in opposite directions are called adjoint when, as in the three opening examples, a question on one side can always be exchanged for a question on the other, and the exchange is consistent throughout. By 1945 all the words needed to define this were there, and the definition takes only a few lines. No theorem forbade anyone to think of it. What was missing was the one look that takes in many examples together.

Of the events that history calls breakthroughs, which kind are most of them? In this book’s view the third kind is the most common. [judgment] A new concept can often be defined in the old language, but the definition is very long, and nobody thinks it worth writing down. So when one speaks of knowledge standing still, cost is the first thing to think of. Only in a few cases has a limit really been reached.

## The three cases of extending a theory {#sec-li-extensions}

The three reasons were found by looking at examples. Could there be a fourth that has simply not come up?

For a single sentence there is no fourth. Either it can be proved, or it can be refuted, or neither can be done. If neither can be done, that is the first reason. If one of them can and nobody has yet done it, that is the third. For a single concept there is no fourth either. Either it cannot be defined, which is the second reason, or it can and nobody has yet thought of it, which is the third.

Then how are they dealt with? When people meet a limit, they add something to the old theory. So the question is how many ways there are of adding something.

Try it on the theory of “less than”. @sec-eq-theories described it: it has a single word, <, and three axioms. Nothing is less than itself. If a is less than b and b is less than c, then a is less than c. Of any two different things, one is less than the other.

**Add an axiom.** Lay down that between any two different things there is always another. The integers do not satisfy this, and the fractions do. So the original three axioms imply neither this sentence nor its opposite. Once it is added, a sentence written in old words, which had no answer, has one.

**Add a word that can be defined.** Lay down that $x \le y$ means $x < y$ or $x = y$. Every sentence that uses ≤ can be turned back into one that uses only <. Not one sentence is added to what can be proved about “less than”. Many sentences just become shorter to write.

**Add a word that cannot be defined.** Add the word “upper part”, and lay down: if x is in the upper part and x is less than y, then y is in the upper part too. In the integers the upper part can be made to start at 1, and it can also be made to start at 100. Both satisfy the rule, and “less than” has not changed at all. From “less than” alone one cannot tell which numbers are in the upper part. This word brings a distinction that could not be expressed before.

::: {.result title="The three cases of an extension"}
Let the old and the new theory both be first-order. The new theory contains all the axioms of the old one, may have further axioms, and uses one more word. Then exactly one of the following three cases holds.

1. The new theory proves a sentence written in old words that the old theory cannot prove.
2. There is no such sentence, and the new word can be defined by old words. Then the new theory amounts to the old theory with this definition added.
3. There is no such sentence, and the new word cannot be defined by old words. Then there are two models in which the old part is exactly the same and the new word refers to different things. [theorem]
:::

When only axioms are added and no new word, either the first case holds or nothing has been gained. The two models in the third case come from Beth’s theorem, mentioned above. The exact conditions and the proof are in [Appendix F](@@ROOT@@en/appendix/f-proofs.html). Put beside the table at the beginning of the chapter, each case deals mainly with one of the reasons. This matching is the view of this book and is not part of the theorem above. [judgment]

:::: {.table #tbl-extensions title="What is added, and what it gives"}
| What is added | What it gives | Which reason it deals with |
|---|---|---|
| An axiom | Old questions get an answer | Unprovable |
| A word that can be defined | Old sentences are shorter to state and shorter to prove | Hard to find |
| A word that cannot be defined | Distinctions can be seen that could not be made before | Undefinable |
::::

This also allows “breakthroughs” to be sorted into kinds. Apart from adding axioms, a new concept has only two uses: it makes something cheap that could already be done, or it makes it possible to tell apart things that could not be told apart.

The two kinds of new concept also meet different objections. [judgment] About the first kind, opponents say that it is only another way of putting things. They are right: not one theorem about the old things has been added. They go wrong when they conclude that it is useless. About the second kind, opponents say that they do not understand what is being talked about. They are right too: in the old words the two situations were one and the same.

Then what does a definition really save? Counted in length alone, the saving is limited. In 2003 Avigad proved the following. In first-order logic, if the rules allow arbitrary intermediate sentences and the theory proves that there are at least two different things, then a proof that uses definitions can always be rewritten as one that does not, and its length grows at most to some fixed power of the original length [@avigad2003]. [theorem] A definition here means one, like that of ≤, that defines a word for a relation.

But before people have found a proof, what they face is all the possible ways of writing one. Suppose there are ten choices for each symbol. A proof 100 symbols long then has to be looked for among $10^{100}$ ways of writing, and one 10 symbols long among only $10^{10}$. [model] Shrinking the length from 100 to 10 is not remarkable, but the range to be searched shrinks to one part in $10^{90}$. So what a good definition mainly saves is searching. Once it is there, people also think of lemmas written with it, and @sec-cost showed that a few lemmas can shorten a proof by a whole tower of exponentials.

The third row of the table needs a remark too. A word that cannot be defined can sometimes make old sentences shorter to prove as well, and shorter by much more. “True” is an example. As said above, the language of arithmetic cannot write it. Add the word “true” to arithmetic, with a few rules about it, and it is possible that not one theorem about numbers is added. When the rules say only how the truth of a sentence is settled by its parts, proofs do not become much shorter either. Add one more axiom, which says that every instance of mathematical induction is true, and there are still no new theorems about numbers. But some proofs become much shorter, by more than any fixed number of exponentials [@enayat2020; @fischer2014]. [theorem] The “classes” of @sec-co-classes are similar. So one and the same word can have both uses.

It should also be clear what the theorem does not say. The third case guarantees only that there are two such models. The old part that they share need not be the one people have in mind, such as the ordinary natural numbers. And it covers only the adding of vocabulary over the same things. “Classes” also add a new kind of thing, and it takes a wider formulation to include them.

A field of study also often drops old axioms. Astronomy, for example, no longer holds that the earth does not move. That is not an extension, and the theorem above does not cover it. A later section is about systems that can correct themselves.

## Can they be told apart in advance? {#sec-li-telling}

Once the three kinds are known, it is natural to ask: which kind is the hard problem in front of us now?

Unfortunately there is no general method. In 1936 Church and Turing proved that no mechanical method exists that can decide, for every sentence, whether it has a proof [@church1936; @turing1936]. [theorem] For individual sentences it can sometimes be known, as with the parallel axiom. For all sentences there is no uniform procedure.

```{figure}
//| figure: unresolved
//| label: fig-unresolved
//| fig-cap: "The time from the posing of nine problems to their outcome. The top two already existed before 1500. Switch to a year in the past, and the problems without an outcome all look alike. Only later is it known which were hard to find and which cannot be done within the rules."
```

@fig-unresolved shows nine famous problems. They were chosen for contrast and cannot be used to count which kind is more common. Seen from the year 1760, Fermat’s last theorem and a formula for the roots of the quintic equation look no different: many masters had tried both, and none had succeeded. Later it became known that the first has a proof. For the second, no such formula can be written with only addition, subtraction, multiplication, division and roots, as Abel proved in 1824. In the division made above, the second problem is close to the second kind: the roots exist, and the prescribed operations cannot express them.

The most recent example is the Riemann hypothesis. It was proposed in 1859 and is about how the prime numbers are distributed. For more than a hundred years nobody could prove it, and so some people put it next to Gödel’s theorem and said that it might be a sentence that cannot be proved. In November 2026 the mathematician Alpöge found a proof with the help of artificial intelligence. It is written in the proof assistant Lean and was checked by several independent programs [@leanrh2026]. [record] So it did have a proof, at least in the axioms of Lean, and it too belongs to the kind that is hard to find. Before that, this could not be seen from outside. As of December 2026 it has been written out for human readers, but these accounts have not been peer reviewed. The conclusion returns to it.

Two other problems in the figure have no outcome yet. One is Goldbach’s conjecture: is every even number greater than 2 the sum of two primes? The other is often written as “whether P equals NP”, and roughly it asks: is every problem whose answers are easy to check also easy to solve? Nobody knows at present which kind they will belong to.

Goldbach’s conjecture has one special feature. If it is false, some even number is a counterexample, and a finite computation can verify that. So if one day it were proved that the usual set theory can neither prove nor refute it, then it would be true. The Riemann hypothesis has this property too. [Chapter 29](https://changkun.de/axiom-of-choice/en/ch29.html) of the author’s *The Axiom of Choice* explains why.

The fourth case is that there is no uniform method of solution. Given a whole class of problems, one asks for a mechanical method that can answer every one of them, and such a method may not exist. Besides “does this sentence have a proof”, there are many more concrete examples. A set of operations that can be done one after another, each of which can also be undone, is called a group. The four turns of a square are an example. A group can be laid down by a few letters and a few rules. In 1911 Dehn asked how one can then decide whether a string of letters equals “doing nothing”. Suppose for example that there is only one letter, a, and that the rule says aaa equals doing nothing. Then it is enough to count the a’s: if their number is divisible by 3, the string equals doing nothing. Novikov proved in the 1950s that some groups have no such method [@novikov1958]. [theorem] Each single problem among them can still have an answer. What is missing is a method that settles them once and for all.

If a field has stood still for a long time, if more and more is put in and less and less comes out, if arguments begin about what counts as a legitimate proof, does this show that a limit has been reached? It can only count as a signal. For two thousand years nobody derived the parallel axiom, and the reason was indeed that it cannot be derived. For more than three hundred years nobody proved Fermat’s last theorem, and the reason was that the proof was hard to find. The same symptoms had two different causes. @sec-lockin applies this question to whole fields and meets the same difficulty.

## Self-reference: one source for four theorems {#sec-li-diagonal}

Unprovable, undefinable, no uniform method of solution: for each of these there is a famous theorem, and these theorems all come from one method. The parallel axiom, the continuum hypothesis and “perpendicular” were settled by building models and by transformations, and are not among them.

Cantor proved that there are more sets of natural numbers than natural numbers, and so more real numbers as well. Russell found that “the set of sets that do not contain themselves” leads to a contradiction. Tarski proved that “true” cannot be expressed. Turing proved that no program can decide for all programs whether they will stop. These four events are spread over several decades, and all of them use the same method.

Imagine a square table. Each row has a name, the columns have the same names, and each cell is filled with “yes” or “no”. Go along the diagonal and change the content of each cell to its opposite, which gives a new row. It differs from the first row in the first cell, from the second row in the second cell, and so on, so it cannot be any of the rows in the table.

```{figure}
//| figure: diagonal
//| label: fig-diagonal
//| fig-cap: "Click any cell to change its content. However the cells are changed, the row obtained by reversing the diagonal cell by cell is never in the table."
```

In 1969 Lawvere used the language of categories to turn this method into a theorem [@lawvere1969]. In the language of sets it can be proved in a few lines.

::: {.result title="If a table lists every row, every change leaves something unchanged"}
Take a table whose rows and columns have the same names and whose cells take their contents from $Y$. If every way of filling in one whole row is already some row of the table, then however the contents of $Y$ are changed, there is something that is unchanged by the change. [theorem]
:::

::: {.proof title="A few lines are enough"}
Write $f(x, y)$ for the content of row $x$ and column $y$. Choose any change $\alpha$, which turns each thing in $Y$ into a thing in $Y$.

Now fill in a row: in column $y$ write $\alpha(f(y, y))$, that is, change what is on the diagonal. By assumption this way of filling in a row is already some row of the table. Call it row $a$. Then for every $y$,
$$
f(a, y) = \alpha(f(y, y)) .
$$
Take $y = a$, which gives $f(a, a) = \alpha(f(a, a))$. So $f(a, a)$ is unchanged by the change.
:::

When “yes” is changed to “no” and “no” to “yes”, both change, and nothing is left unchanged. So a table filled only with “yes” and “no” can never list every row. Different tables give different theorems.

:::: {.table #tbl-diagonal title="One table, used four times"}
| Who | What each row is | What the cells ask | What the missing row shows |
|---|---|---|---|
| Cantor | A set of natural numbers | Whether $y$ is in set number $x$ | Such sets cannot be put in a list; there are more of them than natural numbers |
| Russell | A set | Whether $y$ is an element of the set $x$ | “All sets that do not contain themselves” cannot be collected into a set |
| Turing | A program | Whether program $x$ stops when it reads $y$ | No program can decide for all programs whether they stop |
| Tarski | A sentence with one blank | Whether sentence number $x$ is true with $y$ put in its blank | “True” cannot be written in this language |
::::

The rows of Turing and Tarski need one more remark. If some program could decide whether programs stop, one could write the following program: where the changed row says “yes” it stops, and where the changed row says “no” it runs forever. Its own row would then be exactly the changed row, and would have to be in the table. But the changed row is not in the table, so there is no such program. Tarski’s row works in the same way, with “a program can compute it” replaced by “this language can write it”. Gödel’s theorem goes a step further: it replaces “true” by “can be proved”, and it also uses the fact that proofs can be checked mechanically. All the derivations are in [Appendix F](@@ROOT@@en/appendix/f-proofs.html).

The theorem also shows how to avoid the contradiction. There are only two ways.

The first is to allow one more kind of content in the cells, and to permit only changes that leave something unchanged. This is what programs do. A program can read itself and then do the opposite. In that case it neither stops with the answer “yes” nor stops with the answer “no”. It runs forever, and the opposite of “runs forever” is still “runs forever”. So self-reference no longer leads to a contradiction, and it even becomes an ability. In 1938 Kleene proved the following. If a way of processing programs can itself be carried out by a program, then one can write a program that behaves in the same way as the result of processing it [@kleene1938]. [theorem] Programs that print their own full text are written in this way. The price is that from outside one does not know whether the program will stop.

The second is to forbid certain rows. Set theory does not allow just any condition to collect a set, and type theory does not allow a thing to speak of the level it is on itself. The price is that some things one would like to say cannot be said.

So there is nothing wrong with self-reference itself. What is wrong is to demand three things at once: to be able to speak of oneself, to have an answer to every question, and to have no answers but “yes” and “no”. At most two of the three can be had. [judgment]

## Stepping out of a system {#sec-li-jump}

Gödel’s theorem is often used to show something larger: people can see that the sentence is true, the system cannot prove it, and so people have an ability to step out of a system that machines do not have. Lucas argued in this way in 1961 [@lucas1961], and others have brought the argument up again since.

First, can “stepping out” be written as a rule as well? It can. Take the present system, add a new axiom by a rule that is written out, and get a stronger system. Then do the same to the new system, and keep going. It is even possible to go on after doing this infinitely many times. Turing studied this process in 1939 [@turing1939]. The axiom he added at each step says roughly “every sentence this system proves is true”. He proved that every true sentence of the form “every natural number has a certain property that can be checked” can be reached by some path. In 1962 Feferman used a stronger class of axioms instead, and proved that every true sentence about the natural numbers can be reached by some path [@feferman1962; @pakhomov2025]. [theorem]

This sounds like a victory over Gödel’s theorem, but it is not one. Each true sentence has a path of its own, and no path that can be written down mechanically reaches all true sentences. And to know which path to take, one often has to know the answer first.

A small example can show why. Imagine a sentence that says: every natural number has property P, where P can be checked for each number. Now list a set of axioms by the following rule. At step $n$, first check whether $n$ has property P. If it does, write down axiom number $n$ of arithmetic as usual. If it does not, write down “0 = 1”.

If the sentence is true, the list is just the ordinary axioms of arithmetic, not one more and not one less. So we add a sentence that everyone believes: “the axioms listed in this way do not contradict themselves”. From this sentence it follows at once that every natural number has property P, because a single exception would put 0 = 1 among the axioms. It looks as if “arithmetic does not contradict itself” were enough by itself to prove any true sentence of this kind. But to know that this list of axioms really is ordinary arithmetic, one first has to know that every natural number has property P. The answer is hidden in the way the axioms are written. The logician Franzén analyzed these theorems and pointed out that they rely on precisely this special way of writing [@franzen2004]. [theorem]

So the rules can be written down, but the rules do not tell anyone which path to take.

Now look at people. When people see that the sentence is true, they rely on “this system does not contradict itself”. As long as it has enough arithmetic, the system itself can prove “if I do not contradict myself, then that sentence is true”, so a machine can take this step too. The only difference is that people believe that the system does not contradict itself. Gödel also proved that a system that meets the three conditions above, and has enough arithmetic, cannot prove “this system does not contradict itself”. [theorem] A stronger system can prove it, but then the same question has to be asked about the stronger system.

So Gödel’s theorem says nothing at all about “how people jump between systems”. It is about one fixed system. People change systems, make mistakes and change their minds, and none of this is in the conditions of the theorem. Whether the jumps that people make can be written completely as rules is not known at present. [judgment]

There is another thing people say: knowledge is not one system but many, and Gödel’s theorem covers only one of them. This is half right. If the list of these systems can be produced mechanically, if together they do not contradict one another, and if together they contain basic arithmetic, then putting all their axioms together gives one system again, and the theorem covers it as before. [theorem] To get outside for real, either the list itself must be one that cannot be produced in advance, or the systems must be allowed to contradict one another.

## Systems that can correct themselves {#sec-li-revising}

Up to this point systems only add axioms and never take any back. People change their minds. What happens if changing one’s mind is written as a rule too?

First, a small program. Give it any program and ask whether that program will stop. It at once answers “no”, then lets the program run and watches. If the program stops, it changes its answer to “yes”.

It changes its answer at most once, and its final answer is always right. If the program stops, it stops some day, and the answer is changed. If the program does not stop, the answer stays “no”. @sec-li-diagonal said that no program can decide for all programs whether they stop. This small program does not violate that theorem, because it never announces “this is my final answer”.

In 1965 Putnam and Gold each studied programs of this kind. They may change their answers, on the one condition that they change the answer to any question only finitely often, and the last answer is the one that counts [@putnam1965; @gold1965]. In 1975 Jeroslow applied the same idea to systems of axioms and called the result experimental logics. Axioms can be added at any time and can also be withdrawn, and a sentence that is accepted from some time on without interruption counts as a theorem [@jeroslow1975]. Below, “fixed axioms” always means axioms that a program can check one by one. Four conclusions follow. [theorem]

- **Being able to correct mistakes takes one further.** The small program above gives an answer that is right in the end for every program. No fixed set of axioms that proves nothing false can do this, because if it could, it could be decided whether programs stop.
- **It still does not reach everything.** What is obtained in this way is only a certain class of sentences. The set of all truths about the natural numbers is not among them.
- **It is impossible to answer everything and never be wrong.** Fixed axioms that do not contradict themselves and contain basic arithmetic always leave some sentence without an answer. If answers may be changed, one can make a theory that does not contradict itself and takes a position on every sentence about the natural numbers. But Jeroslow proved that such a theory must leave out some very simple truth, one that says “for every number, some property that can be checked directly holds”. Since the theory takes a position on every sentence, leaving it out means asserting that it is false, and never changing that answer afterwards.
- **It is not known whether one has arrived.** There is no general method that tells people that an answer will not change any more. If there were, one could wait until that moment and read off the answer, and that would again be a program that decides whether programs stop.

The last point matters most. It states the question of @sec-li-telling more exactly: even if a system is right about every question in the end, there is no method that shows, for every question, whether the answer in hand is the final one. Once the small program has said “yes”, it never changes that. When it says “no”, it does not know whether it will have to change it later.

This can be seen on very small programs. A Turing machine is a very simple kind of computer that Turing imagined. It reads and writes on a paper tape, square by square, and every step follows a small table. The number of rows in the table is called its number of states. With two states, and with only two kinds of symbols on the tape, there are 6,561 Turing machines in all. Let the small program first answer “will not stop” for each of them, and then watch them run, starting from a blank tape. By step 6, 1,165 of them have stopped, and those answers have been corrected one by one. From then until step 1,000 there is not a single correction more. Will there be one at step 1,001? From this record alone one can never be sure. A theorem has to be proved separately, that a machine with two states that stops at all does so within 6 steps, before one can be at ease. With five states this number of steps is 47,176,870, and that was not proved until 2024 [@bbchallenge2025]. [theorem] With somewhat more states even the usual axioms of set theory are not enough. By December 2026 a machine with 155 states had been found, and the proof about it had been checked with a proof assistant. As long as these axioms prove no false sentence about the natural numbers, they can prove neither that it stops nor that it does not [@zf155]. [theorem]

For an arbitrary number of states no program can compute this number of steps. So **when it is safe to stop waiting is itself a question without a general method.**

“How people step out of a system”: this may be the closest that present mathematics comes to describing it. [judgment] Stepping out takes no special insight. It takes the willingness to withdraw what one has said. Whoever can withdraw can get beyond any fixed set of axioms. The price is that for many questions there is no way to be certain whether the conclusion in hand is the last one. The two cannot be separated.

This is still only a result about formal systems. Whether a science stands still or breaks through also depends on people, on tools and on their dealings with one another, and none of these are in the theorems. So this book does not use Gödel’s theorem and these theorems to explain why a particular science has come to a standstill. @sec-waysout borrows them in one place, to discuss whether a system can be built that judges whether other systems have come to a standstill.

## Distinctions given up on purpose {#sec-li-chosen}

That something cannot be defined is not always a defect.

Topology studies shapes that may be stretched and bent but not torn. In its eyes a cup with a handle and a doughnut are the same shape, because one can slowly be changed into the other. Topology cannot tell the two apart because it lays down that “can be changed continuously into” counts as the same. It gives up length, angle and size on purpose.

What it gets in return is usefulness. Because length is left out, the same conclusions can be used for knots, surfaces, networks and the shape of data. If it could tell a cup from a doughnut, length would have to be brought back in, and these conclusions would lose their generality.

Every structure chooses in this way what to look at and what not to look at. Among the three things of @sec-structure, “what counts as the same” is this choice. So the question is not whether there are things that cannot be seen, because there always are. The question is whether, when they need to be seen, one can change to another structure. [judgment]

## Limits of this chapter {#sec-li-limits}

The three reasons and the three cases can be told apart clearly only for systems that are written with complete precision. In a field of study neither the vocabulary nor the methods are fixed for good. A concept that could not be defined at first can often become definable little by little, and there is no sharp line between the second kind and the third.

The statement that most breakthroughs belong to the third kind rests on a small number of famous examples. The history of mathematics also has great events of the first kind, such as non-Euclidean geometry and the continuum hypothesis. To say what share each kind has, one would have to collect examples systematically, and this book has not done that. Moreover, one can say with certainty that a problem belongs to the third kind only after it has been solved.

In the end the third reason is cost, and cost depends on the structure, on who is looking, and on what tools they have at hand. That is the subject of the next chapter.

## Side topic: Progress after Gödel {#sec-li-after}

Gödel’s theorem was published in 1931, and it often leaves the impression that logic ended there. In fact there has been a great deal of progress since. Only four strands that bear on this book are described here.

**How strong the axioms must be for a theorem.** From the 1970s on, Friedman, Simpson and others asked the question the other way round: given a familiar theorem, what axioms does it take, at the least, to prove it? They found that many theorems fall exactly on one of five groups of axioms, and that the theorem itself in turn implies that group of axioms. For example, “every bounded sequence of numbers has a convergent subsequence” corresponds exactly to the third of these groups [@simpson2009]. [theorem] There are exceptions too. Ramsey’s theorem for pairs says: join every two of infinitely many points with a line and color each line red or blue, and it is always possible to find infinitely many of the points such that all the lines between them have the same color. It is not equivalent to any of the five groups [@seprm; @liu2012]. [theorem] Research of this kind can compare how strong the axioms must be for different theorems.

**Can the axioms be strengthened forever?** Set theorists have proposed many axioms that assert that “very large sets exist”. Arranged by strength, the known axioms of this kind fall roughly into a line, and each later one can prove that the earlier ones do not contradict themselves. Many people take this as a sign that they are reasonable. It is only an observation, and nobody has proved it. Logicians can deliberately construct axioms whose strengths cannot be compared, but such examples are generally considered unnatural. Hamkins has since given a number of examples which, he argues, are just as natural and still cannot be compared in strength [@hamkins2025].

**A different foundation.** Type theory starts from “types” and does not start from sets. From the 2000s on, Voevodsky and others combined it with the mathematics that studies shapes, and even the meaning of “equal” changed; see @sec-eq-univalence.

**How much information the axioms hold.** In the 1970s Chaitin proved that for a set of axioms that can be listed mechanically and does not prove false sentences there is always an upper bound. There are infinitely many strings of symbols whose shortest description exceeds this bound, but for not one of them can these axioms prove that it does [@chaitin1974]. [theorem] He interpreted this as follows: a theorem cannot hold more information than the axioms do. This interpretation has met with detailed criticism [@vanlambalgen1989; @raatikainen1998]. The size of the bound depends on how programs are numbered. With another numbering, two sets of axioms of vastly different strength can have the same bound, so the bound cannot serve as the “amount of information” in the axioms. Besides, even very weak axioms can prove “such and such equals itself”, and this “such and such” can be as long as one likes. So there is no basis for using this theorem to show that “knowledge cannot go beyond what the axioms already contain”.
