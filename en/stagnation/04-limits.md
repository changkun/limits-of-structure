---
status: done
synopsis: There can be three reasons why a result cannot be reached inside a structure. This book holds that most breakthroughs in history were of the kind that is “hard to find”.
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
| Hard to find | It can be stated and it can be proved, but nobody has found it | Adjoint functors; Fermat’s last theorem | Change the tools, change the wording, or wait |
::::

The first two are real limits: inside this structure no amount of effort helps. The third is a question of cost, and with enough effort the result can be had. The table is about a single sentence or a single concept. If the question is whether a whole class of problems has a uniform method of solution, there is a fourth case, which comes later. First, the three are taken one at a time.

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

The best-known example is Tarski’s theorem on truth [@tarski1936]. In the language that speaks of the natural numbers, one can give every sentence a number, and one can also say exactly “the sentence with such and such a number has a proof”. But one cannot say “the sentence with such and such a number is true”. If one could, one could write a sentence “this sentence is not true”, which could be neither true nor false. [theorem]

Against this kind of limit the vocabulary has to be enlarged. Add “perpendicular”, and geometry can speak of angles. Add “true”, and the result is a stronger language, which again has a “true” of its own that it cannot express.

## Hard to find {#sec-li-expensive}

In the third case nothing is wrong with the structure. The axioms are enough, the vocabulary is enough, and it is only that nobody has found the result.

Fermat’s last theorem is an example. Fermat wrote it in the margin of a book: for $n$ greater than 2, no positive integers satisfy $x^n + y^n = z^n$. A high school student can understand it. In 1995 Wiles published a proof, part of which was completed together with Taylor [@wiles1995; @taylor1995]. Counted from 1637, the year usually given, 358 years lay in between. The four color theorem says that with only four colors any map can be colored so that neighboring regions differ. It was proposed in 1852, and proved only in 1976, by Appel and Haken with the help of a computer [@appelhaken1977].

Someone may ask: if the proof exists, why not have a machine check all strings of symbols one by one, from short to long? In principle this always finds it. In practice, with 50 kinds of symbols, the sentences of length only 100 already number 50 to the power 100. Written out, this number has 170 digits, and it is far larger than the number of atoms in the observable universe.

So the search for a proof needs a direction, and the direction comes from concepts that already exist. The proof by Wiles used elliptic curves, modular forms and Galois representations, all of them concepts that took shape only in the 19th century or later. Fermat’s sentence did not change. What changed was which words were available around it. As @sec-cost showed, which conclusions can be used in between has an enormous effect on the length of a proof. Without these concepts those conclusions in between could not even have been stated, and even though a proof existed, hardly anyone could have found it. [judgment]

Adjoint functors belong to this kind too. They are a concept, so there is nothing to prove. The hard part is for someone to put it into words. Two functors in opposite directions are called adjoint when, as in the three opening examples, a question on one side can always be exchanged for a question on the other. By 1945 all the words needed to define this were there, and the definition takes only a few lines. No theorem forbade anyone to think of it. What was missing was the one look that takes in many examples together.

Of the events that history calls breakthroughs, which kind are most of them? In this book’s view the third kind is the most common. [judgment] A new concept can often be defined in the old language, but the definition is very long, and nobody thinks it worth writing down. So when one speaks of knowledge standing still, cost is the first thing to think of. Only in a few cases has a limit really been reached.

## Can they be told apart in advance? {#sec-li-telling}

Once the three kinds are known, it is natural to ask: which kind is the hard problem in front of us now?

Unfortunately there is no general method. In 1936 Church and Turing proved that no mechanical method exists that can decide, for every sentence, whether it has a proof [@church1936; @turing1936]. [theorem] For individual sentences it can sometimes be known, as with the parallel axiom. For all sentences there is no uniform procedure.

```{figure}
//| figure: unresolved
//| label: fig-unresolved
//| fig-cap: "The time from the posing of nine problems to their outcome. The top two already existed before 1500. Switch to a year in the past, and the problems without an outcome all look alike. Only later is it known which were hard to find and which cannot be done within the rules."
```

@fig-unresolved shows nine famous problems. They were chosen for contrast and cannot be used to count which kind is more common. Seen from the year 1800, Fermat’s last theorem and a formula for the roots of the quintic equation look no different: many masters had tried both, and none had succeeded. Later it became known that the first has a proof. For the second, no such formula can be written with only addition, subtraction, multiplication, division and roots, as Abel proved in 1824. In the division made above, the second problem is close to the second kind: the roots exist, and the prescribed operations cannot express them.

The most recent example is the Riemann hypothesis. It was proposed in 1859 and is about how the prime numbers are distributed. For more than a hundred years nobody could prove it, and so some people put it next to Gödel’s theorem and said that it might be a sentence that cannot be proved. In November 2026 the mathematician Alpöge found a proof with the help of artificial intelligence. It is written in the proof assistant Lean and was checked by several independent programs [@leanrh2026]. [record] So it did have a proof, at least in the axioms of Lean, and it too belongs to the kind that is hard to find. Before that, this could not be seen from outside. As of December 2026 there is no generally accepted complete proof that people can read and understand. The conclusion returns to it.

Two other problems in the figure have no outcome yet. One is Goldbach’s conjecture: is every even number greater than 2 the sum of two primes? The other is often written as “whether P equals NP”, and roughly it asks: is every problem whose answers are easy to check also easy to solve? Nobody knows at present which kind they will belong to.

Goldbach’s conjecture has one special feature. If it is false, some even number is a counterexample, and a finite computation can verify that. So if one day it were proved that the usual set theory can neither prove nor refute it, then it would be true. The Riemann hypothesis has this property too. [Chapter 29](https://changkun.de/axiom-of-choice/en/ch29.html) of the author’s *The Axiom of Choice* explains why.

The fourth case is that there is no uniform method of solution. Given a whole class of problems, one asks for a mechanical method that can answer every one of them, and such a method may not exist. Besides “does this sentence have a proof”, there are many more concrete examples. In 1911 Dehn asked: once a group has been laid down by a few letters and a few rules, how can one decide whether a string of letters equals “doing nothing”? Suppose for example that there is only one letter, a, and that the rule says aaa equals doing nothing. Then it is enough to count the a’s: if their number is divisible by 3, the string equals doing nothing. Novikov proved in the 1950s that some groups have no such method [@novikov1958]. [theorem] Each single problem among them can still have an answer. What is missing is a method that settles them once and for all.

If a field has stood still for a long time, if more and more is put in and less and less comes out, if arguments begin about what counts as a legitimate proof, does this show that a limit has been reached? It can only count as a signal. For two thousand years nobody derived the parallel axiom, and the reason was indeed that it cannot be derived. For more than three hundred years nobody proved Fermat’s last theorem, and the reason was that the proof was hard to find. The same symptoms had two different causes. @sec-lockin applies this question to whole fields and meets the same difficulty.

## Stepping out of a system {#sec-li-jump}

Gödel’s theorem is often used to show something larger: people can see that the sentence is true, the system cannot prove it, and so people have an ability to step out of a system that machines do not have. Lucas argued in this way in 1961 [@lucas1961], and others have brought the argument up again since.

First, can “stepping out” be written as a rule as well? It can. Whenever the system has a true sentence that it cannot prove, add a new axiom and get a stronger system, then do the same to the new system, and keep going. It is even possible to go on after doing this infinitely many times. Turing studied this process in 1939 [@turing1939]. The axiom he added at each step says roughly “every sentence this system proves is true”. He proved that every true sentence of the form “every natural number has a certain property that can be checked” can be reached by some path. In 1962 Feferman used a stronger class of axioms instead, and proved that every true sentence about the natural numbers can be reached by some path [@feferman1962; @pakhomov2025]. [theorem]

This sounds like a victory over Gödel’s theorem, but it is not one. Each true sentence has a path of its own, and no path that can be written down mechanically reaches all true sentences. And to know which path to take, one often has to know the answer first.

A small example can show why. Imagine a sentence that says: every natural number has property P, where P can be checked for each number. Now list a set of axioms by the following rule. At step $n$, first check whether $n$ has property P. If it does, write down axiom number $n$ of arithmetic as usual. If it does not, write down “0 = 1”.

If the sentence is true, the list is just the ordinary axioms of arithmetic, not one more and not one less. So we add a sentence that everyone believes: “the axioms listed in this way do not contradict themselves”. Then something strange happens. From this sentence it follows at once that every natural number has property P, because a single exception would put 0 = 1 among the axioms. It looks as if “arithmetic does not contradict itself” were enough by itself to prove any true sentence of this kind. But to know that this list of axioms really is ordinary arithmetic, one first has to know that every natural number has property P. The answer is hidden in the way the axioms are written. The logician Franzén analyzed these theorems and pointed out that they rely on precisely this special way of writing [@franzen2004]. [theorem]

So the rules can be written down, but knowing how to choose does not come for free.

Now look at people. When people see that the sentence is true, they rely on “this system does not contradict itself”. As long as it has enough arithmetic, the system itself can prove “if I do not contradict myself, then that sentence is true”, so a machine can take this step too. The only difference is that people believe that the system does not contradict itself. This the system cannot prove. A stronger system can prove it, but then the same question has to be asked about the stronger system.

So Gödel’s theorem says nothing at all about “how people jump between systems”. It is about one fixed system. People change systems, make mistakes and change their minds, and none of this is in the conditions of the theorem. Whether the jumps that people make can be written completely as rules is not known at present. [judgment]

This is also why the book discusses Gödel’s theorem only in this chapter. It is an exact result about formal systems. It cannot be used to explain why a science has come to a standstill, or why people are able to break through.

## Distinctions given up on purpose {#sec-li-chosen}

That something cannot be defined is not always a defect.

Topology studies shapes that may be stretched and bent but not torn. In its eyes a cup with a handle and a doughnut are the same shape, because one can slowly be changed into the other. Topology cannot tell the two apart because it lays down that “can be changed continuously into” counts as the same. It gives up length, angle and size on purpose.

What it gets in return is usefulness. Because length is left out, the same conclusions can be used for knots, surfaces, networks and the shape of data. If it could tell a cup from a doughnut, length would have to be brought back in, and these conclusions would lose their generality.

Every structure chooses in this way what to look at and what not to look at. Among the three things of @sec-structure, “what counts as the same” is this choice. So the question is not whether there are things that cannot be seen, because there always are. The question is whether, when they need to be seen, one can change to another structure. [judgment]

## Limits of this chapter {#sec-li-limits}

The three cases can be told apart clearly only for systems that are written with complete precision. In a field of study neither the vocabulary nor the methods are fixed for good. A concept that could not be defined at first can often become definable little by little, and there is no sharp line between the second kind and the third.

The statement that most breakthroughs belong to the third kind rests on a small number of famous examples. The history of mathematics also has great events of the first kind, such as non-Euclidean geometry and the continuum hypothesis. To say what share each kind has, one would have to collect examples systematically, and this book has not done that. Moreover, one can say with certainty that a problem belongs to the third kind only after it has been solved.

In the end the third reason is cost, and cost depends on the structure, on who is looking, and on what tools they have at hand. That is the subject of the next chapter.

## Side topic: The common form of diagonal arguments {#sec-li-diagonal}

Cantor proved that there are more real numbers than natural numbers. Russell found that “the set of sets that do not contain themselves” leads to a contradiction. Gödel wrote down a sentence that cannot be proved. Turing proved that no program can decide for all programs whether they will halt. These four events are spread over several decades, and all of them use the same method.

Imagine a square table. Each row has a name, the columns have the same names, and each cell is filled with “yes” or “no”. Go along the diagonal and change the content of each cell to its opposite, which gives a new row. This row cannot be any of the rows in the table: it differs from the first row in the first cell, from the second row in the second cell, and so on.

- If each row of the table is an infinite string of 0s and 1s, the new row is the string that was left out, so there are more such strings than natural numbers;
- If the cells say “whether this set contains that set”, the new row is Russell’s set;
- If the cells say “whether this program halts when it reads that program”, the new row is the program that cannot be decided;
- If the cells say “whether this property can be proved of that number”, the new row leads to Gödel’s sentence.

In 1969 Lawvere used the language of categories to write down one theorem that covers the arguments of Cantor, Russell, Gödel and Tarski [@lawvere1969], and others later wrote down the one for Turing [@yanofsky2003]. Roughly, it says: if there is a table that lists every possible row, then for any way of changing the content of the cells there must be something that stays the same after the change. When “yes” and “no” are exchanged, neither stays the same, so there is no such table. [theorem]

This is a small example of what can be seen by changing to another language. The arguments had belonged to different fields, and once written with arrows they are special cases of one theorem.

## Side topic: Progress after Gödel {#sec-li-after}

Gödel’s theorem was published in 1931, and it often leaves the impression that logic ended there. In fact there has been a great deal of progress since. Only four strands that bear on this book are described here.

**How strong the axioms must be for a theorem.** From the 1970s on, Friedman, Simpson and others asked the question the other way round: given a familiar theorem, what axioms does it take, at the least, to prove it? They found that many theorems fall exactly on one of five groups of axioms, and that the theorem itself in turn implies that group of axioms. For example, “every bounded sequence of numbers has a convergent subsequence” corresponds exactly to the third of these groups [@simpson2009]. [theorem] There are exceptions too. Ramsey’s theorem for pairs says: join every two of infinitely many points with a line and color each line red or blue, and it is always possible to find infinitely many of the points such that all the lines between them have the same color. It is not equivalent to any of the five groups [@seprm; @liu2012]. [theorem] Research of this kind can compare how strong the axioms must be for different theorems.

**Can the axioms be strengthened forever?** Set theorists have proposed many axioms that assert that “very large sets exist”. Arranged by strength, the known axioms of this kind fall roughly into a line, and each later one can prove that the earlier ones do not contradict themselves. Many people take this as a sign that they are reasonable. It is only an observation, and nobody has proved it. Logicians can deliberately construct axioms whose strengths cannot be compared, but such examples are generally considered unnatural. Hamkins has since given a number of examples which, he argues, are just as natural and still cannot be compared in strength [@hamkins2025].

**A different foundation.** Type theory starts from “types” and does not start from sets. From the 2000s on, Voevodsky and others combined it with the mathematics that studies shapes, and even the meaning of “equal” changed; see @sec-eq-univalence.

**How much information the axioms hold.** In the 1970s Chaitin proved that for a set of axioms that can be listed mechanically and does not prove false sentences there is always an upper bound. There are infinitely many strings of symbols whose shortest description exceeds this bound, but for not one of them can these axioms prove that it does [@chaitin1974]. [theorem] He interpreted this as follows: a theorem cannot hold more information than the axioms do. This interpretation has met with detailed criticism [@vanlambalgen1989; @raatikainen1998]. The size of the bound depends on how programs are numbered. With another numbering, two sets of axioms of vastly different strength can have the same bound, so the bound cannot serve as the “amount of information” in the axioms. Besides, even very weak axioms can prove “such and such equals itself”, and this “such and such” can be as long as one likes. So there is no basis for using this theorem to show that “knowledge cannot go beyond what the axioms already contain”.
