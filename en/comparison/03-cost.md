---
status: done
synopsis: Equivalence guarantees only that the same places can be reached. How long the way is depends on the operations allowed and on the cost of translation.
---
# Cost: Why Equivalent Structures Differ in Effort {#sec-cost}

Here is a multiplication to do: CXXVIII times XLVII.

Now do it again: 128 times 47.

The two problems are the same problem, and the answer to both is 6,016. In the second notation it takes 6 multiplications of single digits and 10 written digits to get there. In the first, one can proceed like this. Rewrite XLVII as XXXXVII, so that there are 7 letters on each side. Multiply every letter by every letter on the other side, 49 times in all. Then gather the resulting letters: five I’s are exchanged for one V, two V’s for one X, and so on. Leaving out the rewriting step, this takes 69 written letters.

The two notations can express the same integers, and the same addition and multiplication. In the terms of @sec-equivalence there is a complete translation between them. The effort they take is not the same.

This example invites a conclusion that comes too fast: Roman numerals were hard to use, and so they were dropped. Chrisomalis, who studies the history of numerals, warns that the Romans usually calculated with pebbles or an abacus and used numerals mainly to write down the result. To say that they gave up these numerals because calculating with them was hard is to project today’s habits onto the ancients [@chrisomalis2020]. The procedure above, too, is only one that would work. Most of the details of how the Romans calculated with numerals have been lost.

Schlimm and Neth wrote programs to compare the two notations [@schlimm2008]. Over all multiplication problems with numbers from 1 to 100, the multiplication table is consulted on average nearly seven times as often with Roman numerals as with Arabic ones. But the table that has to be memorized is half the size, with only 49 entries against 100 for Arabic numerals. There are several kinds of cost, and where one is lower another may be higher.

This chapter asks two things. When two structures are equivalent, how much can their costs really differ? And where does the difference come from?

## Three kinds of cost {#sec-co-three}

The effort that mathematics takes is of roughly three kinds:

1. **How long it is to say**: how many symbols it takes to write down an object or a sentence;
2. **How long it is to prove**: how many symbols it takes to write down a complete proof;
3. **How long it takes to find**: how many attempts are needed to find a proof when there is no answer yet.

The three have to be kept apart. A problem can have a short answer and a long proof. The proof can also be short and still take centuries to find. The following sections take the three in turn and ask how much each can differ between equivalent structures.

## The length of a description {#sec-co-saying}

Take the first kind first. It has a surprising result: in the loosest sense, changing the structure does not save much.

Computer science has a way of measuring information. The **shortest description** of a string of symbols is the shortest program that can print it. A million 0s have a short description. Of the possible results of a million coin tosses, the great majority have no description that is noticeably shorter.

How long the shortest program is depends, of course, on the language it is written in. But the difference has an upper bound. Suppose there are two languages, A and B, and any program that can be written at all can be written in either of them. First write a translator in B that reads programs in A and carries them out. Then any program in A can be used in B once this translator is put in front of it. The length of the translator is fixed. It does not grow with the length of what is described [@grunwald2008].

::: {.result title="Invariance of the shortest description"}
For any string of symbols, the shortest descriptions in two universal description languages differ in length by no more than a fixed number. This number depends only on the two languages. [theorem]
:::

The theorem has a strong condition: a description may be any program at all, and so it can bring the translator with it. In ordinary use a structure gives no such freedom, and only its own notation is available. Then the difference can be without bound. If numbers are recorded by tally marks, for example, a million takes a million marks, and decimal notation takes only 7 digits, although the rule for translating between the two could not be simpler.

So the sentence “structure A can say things more briefly” has to be taken apart. If one may translate freely, then for things that are complex enough the two sides are almost equally short. If only a structure’s own notation may be used, the difference depends on whether it has convenient abbreviations. Each place in decimal notation is an abbreviation for many tally marks.

What abbreviations do is even clearer in the next kind of cost.

## Lemmas and the length of proofs {#sec-co-lemmas}

Now the second kind, the length of a proof. Start with a simple example.

There is a very long ladder, and two things are known: one can stand on rung 0, and from whichever rung one stands on, one can climb one more. The task is to prove that rung 1,024 can be reached.

The most direct proof goes rung by rung: rung 0 can be reached, so rung 1 can be reached; rung 1 can be reached, so rung 2 can be reached. Written out in this way, “climb one more” is used 1,024 times.

One can also begin by proving some sentences in between.

- From whichever rung one stands on, one can climb 2 more. This comes from using “climb 1” twice.
- From whichever rung one stands on, one can climb 4 more. This comes from using “climb 2” twice.
- From whichever rung one stands on, one can climb 8 more. This comes from using “climb 4” twice.

To get to “climb 1,024” in this way takes only 10 sentences in between. Each uses the one before it twice, and at the end the last one is used once, starting from rung 0. That makes 21 uses in all. Such sentences in between are called **lemmas**: conclusions that are proved first and then used again and again.

```{figure}
//| figure: ladder
//| label: fig-ladder
//| fig-cap: "How many steps the same conclusion takes with lemmas and without. One step is one use of a known rule. Drag the slider to change the height of the target. Each division of the vertical axis is a factor of 10. The numbers are computed."
```

@fig-ladder shows the number of steps for the two ways of writing the proof. Each time the height of the target doubles, the proof without lemmas doubles in length, and the proof with lemmas grows by only two steps. For rung 2 to the power 30, the first takes more than a billion steps and the second takes 61. [theorem]

Both ways prove the same conclusion, and both use the same two known facts. The only difference is that the second is allowed to prove a sentence about “any rung” first and then use it again and again.

The key is that a lemma says “from **whichever rung** one stands on”. Because it holds for every rung, the same sentence can be used twice in different places.

Logicians have long known that forbidding lemmas does not reduce what can be proved. Every proof that uses lemmas can be rewritten as one that does not. But the price of rewriting can be astonishing. In the ladder example the length goes from $n$ to 2 to the power $n$, and that is only the beginning. In 1979 Statman and Orevkov each found, independently, a series of problems whose proofs with lemmas are not long. Once the lemmas are removed, the length is like a tower: 2, 4, 16, 65,536, where each number is 2 to the power of the number before it. Each time the problem becomes a little harder, the tower gains one more layer [@statman1979; @orevkov1982]. The fifth layer of this tower is a number with 19,729 digits. [theorem] What sets these problems apart from the ladder is that their lemmas are stronger. Each one leads from “$x$ has a certain property” to “2 to the power $x$ has another property”, and lemmas of this kind can be used one after another.

## Two sets of proof rules {#sec-co-systems}

The second example comes from pigeons and holes. If 11 pigeons fly into 10 holes, at least one hole has two pigeons in it. Even a small child finds this obvious.

Now have it proved by a machine that understands only “and”, “or” and “not”. First write down 110 simple sentences: “pigeon 1 is in hole 1”, “pigeon 1 is in hole 2”, and so on. Then use them to write the conditions: every pigeon is in some hole, and no two pigeons are in the same hole. From these conditions the machine has to derive a contradiction.

There are two sets of proof rules that can both do this job, and both can prove every sentence that must hold by logic alone.

- **The textbook rules.** Some basic axioms, together with “from A, and from ‘if A then B’, get B”. The sentences in between may be as complicated as one likes.
- **Resolution.** There is only one rule: from “A or B” and “not A or C”, get “B or C”. The sentences in between can only be ones joined by “or”. It is well suited to machines, and the reasoning in many automatic solvers amounts to the same thing.

The two sets of rules can prove equally much, and in this sense they are equivalent. But for “$n+1$ pigeons, $n$ holes”, Haken proved in 1985 that the length of a resolution proof grows exponentially with $n$ [@haken1985]. Buss proved in 1987 that the textbook rules need only a polynomial length, that is, one that grows roughly like some fixed power of $n$ [@buss1987]. [theorem]

Where does the difference come from? People prove this by counting: 10 holes hold at most 10 pigeons. The textbook rules allow very complicated sentences in between, and these can express “how many holes the first few pigeons take up in all”. Resolution can write only sentences joined by “or”. It cannot state a number, so it has to rule out the various pairings of pigeons and holes one by one.

One addition to resolution is enough to make the hard problem easy. In 1976 Cook allowed it to give a sentence a new name, and from then on to use the name in place of the whole sentence [@cook1976]. With names it can say “after the last pigeon has been moved away, a certain pigeon is in a certain hole”. This turns the problem with 10 holes into the problem with 9, and so on all the way down. The number of lines in a proof written like this grows roughly like the fourth power of $n$. [theorem] By this book’s own count, there are 11,891 lines in all for 10 holes, with the conditions at the start included.

The ladder in @fig-ladder and the pigeons here make the same point. What can be reached is the same, and so is what is known at the beginning. The enormous difference comes from what may be said in between, and from whether something once said can be used again and again. Resolution has to be able to give a complicated sentence a name before it can state useful conclusions in between.

## What a name does: the mutilated chessboard {#sec-co-chessboard}

Another example of what is gained by giving something a name is easier to picture.

Take a chessboard of 8 by 8 squares and cut off the two squares in the top left and bottom right corners, which leaves 62 squares. A domino covers exactly two adjacent squares. Can 31 dominoes cover all the squares that are left?

If one tries it out domino by domino, there is almost no end to it. Here is another way: color the squares alternately black and white. Two adjacent squares are always one black and one white, so each domino covers one black and one white, and 31 dominoes cover 31 black and 31 white. But the two corners that were cut off have the same color, so what is left is 30 squares of one color and 32 of the other. They cannot be covered.

The problem itself does not mention colors. Color is a new word, and it can be defined entirely in the old words: add the number of the row to the number of the column, and the square counts as white if the sum is odd and as black if it is even. In the terms of @sec-ba-definitions, adding this word does not add a single conclusion about the chessboard. But with it, a proof that was almost impossible to write out becomes a few sentences long.

There is a theorem about this difference as well. Resolution has no way of giving the colors a name. For a mutilated chessboard with sides of length $2n$, the length of a resolution proof grows at least exponentially with $n$ [@dantchev2001]. [theorem] The textbook rules allow sentences as complicated as one likes, so “black” and “white” can be written out in terms of rows and columns even without a name, only at greater length each time. Resolution does not have even this longer way of writing.

Someone who checks every way of laying the dominoes reaches the same conclusion, but cannot say why it is so. Someone who colors the squares can say why in one sentence. The new word tells us no new facts. What it changes is how much we have to look at. @sec-to-chessboard discusses how hard it is for people to think of this new word.

## The difficulty of finding a proof {#sec-co-finding}

The third kind of cost is the hardest to deal with: even a short proof may not be found.

To check a proof, one only has to read it line by line. To find a proof, one has to pick the few right steps out of many possible ones. Could there be an automatic method that, whenever a short proof exists, finds one nearly as short in a reasonable time?

For resolution the answer is very probably no. Atserias and Müller proved that if there were such a method, then every problem whose answers are easy to check could be solved quickly, such as drawing up a complicated timetable [@atserias2020]. In computer science these are called NP problems. Most researchers believe that the hardest of them have no fast method of solution, but nobody has yet been able to prove it, so this conclusion rests on that conjecture. [theorem]

This shows that a short proof and a proof that is easy to find are two different things. Resolution has few rules and so few choices at each step, which helps the search. The textbook rules are rich and proofs can be short, but there are infinitely many sentences that could be written at each step, and there is hardly a place to start looking. A structure that makes proofs shorter may at the same time make them harder to find.

## When only the vocabulary changes {#sec-co-vocabulary}

The enormous differences above all come from different rules. If the rules are the same and only the vocabulary differs, for example “less than” on one side and “at most” on the other, will the difference still be so large?

No. Suppose that two theories each have only finitely many axioms and a finite vocabulary, that they use the same rules of inference, that these rules allow lemmas, and that the theories are definitionally equivalent in the sense of @sec-equivalence. Then any proof in one of them can be translated line by line into a proof in the other. Each line grows only to a limited extent, and the translation of each axiom needs to be proved only once.

::: {.result title="If only the vocabulary changes, proof lengths differ by a limited amount"}
If two theories each have finitely many axioms and a finite vocabulary, have the same rules, which allow lemmas, and are definitionally equivalent, then the shortest proofs of the same conclusion on the two sides differ in length by at most a polynomial. [theorem]
:::

This means: if one side has a proof of length $m$, the other side has a proof whose length is at most some fixed power of $m$ times a fixed number. The two theories determine the power and the number, and both can be large. The set theory ZF and Peano arithmetic have infinitely many axioms, so the result cannot be applied to them directly.

The reasoning is outlined in [Appendix B](@@ROOT@@en/appendix/b-theorems.html). There were results of this kind long before: Cook and Reckhow proved that the various textbook rules for propositional logic, whichever axioms and connectives are chosen, can also be translated into one another with proof lengths that differ only by a polynomial [@cook1979; @reckhow1976]. Avigad proved that in first-order logic, when the only words added are words for relations that can be defined, the length saved is almost never more than polynomial [@avigad2003]. [theorem]

A polynomial difference is not always small in practice. Suppose one wants to say “an odd number of these 32 propositions are true”. With a word for “exactly one of them holds”, each proposition is written only once. With only “and”, “or” and “not”, the propositions have to be written at least 1,024 times in all [@rossman2019]. [theorem] If a proof becomes ten times longer, people may give up. But this is a different matter from an exponential difference: more time and more hands can make up for the first, and they cannot make up for the second.

## Cheap one way, costly the other {#sec-co-classes}

If the additional words cannot be defined in the old ones, the difference can become large again, even though not one more of the old sentences can be proved.

Set theory is commonly written in two ways. ZF speaks only of sets. GB speaks of “classes” as well. “All sets”, for example, is a class, and it is too large to count as a set. Of the sentences that speak only of sets, the two can prove exactly the same ones. [theorem]

Translating from ZF to GB takes hardly any effort, because a proof in ZF needs only small changes to become a proof in GB. In the other direction, when a proof in GB is rewritten as a proof in ZF, it sometimes becomes too long to write down. There is a series of sentences that speak only of sets and whose proofs in GB are never long, but whose shortest proofs in ZF grow like the tower of exponentials described above [@pudlak1998]. [theorem] All this assumes that ZF does not contradict itself.

This gives a situation that will come up again and again: **cheap one way, costly the other.** The two sides can reach the same places. People who use GB can use the results of ZF at any time, but people who use ZF cannot get hold of the short proofs of GB. @sec-lk-selection explains that a place of this kind is easy to enter and hard to leave, and that a structure can therefore last for a long time without being very concise.

## The effort people make {#sec-co-people}

So far everything has been about the length of strings of symbols. When people look at something, how much effort it takes also depends on their eyes and their memory.

In 1987 the psychologists Larkin and Simon studied diagrams and text [@larkinsimon1987]. They distinguished two kinds of equivalence:

- **Informationally equivalent**: all the information that one side has can be inferred from the other, and the other way round as well;
- **Computationally equivalent**: it can be inferred, and just as quickly and just as easily.

Take a problem about pulleys. One can write down, sentence by sentence, how each pulley is related to each rope, or one can draw a diagram, and the information can be exactly the same. Someone looking at the diagram follows the rope and always has in view what is needed next. Someone reading the text has to search a pile of sentences for the relevant one at every step. Larkin and Simon simulated both ways of reading with programs. Solving the problem from the text, the program had to look at items 138 times. Solving it from the diagram, it hardly had to search at all. They also explained that this advantage exists only if the diagram is drawn suitably and the person looking at it knows how to use it.

Their distinction is exactly what this chapter is about. The first three levels of equivalence in @sec-equivalence all belong to the first kind. What people care about is often the second.

The two formulations of quantum mechanics are another case. In the autumn of 1925 Pauli calculated the energies of the hydrogen atom with matrix mechanics, by an extremely laborious route, and published the result the next year [@pauli1926]. Schrödinger solved the same problem with his wave equation, using differential equations, which physicists had long been familiar with, and textbooks still present it that way today. The two sides reached the same energies. [record] The word “familiar” matters a great deal here: whether a notation saves effort also depends on what its users have learned before.

## The example of Bourbaki {#sec-co-bourbaki}

Bourbaki and category theory have both dealt with the same topic, so the two can be compared.

Many mathematical constructions have a common form. Join letters freely into words, and the result is a free group. Fill in a number line that has gaps, and the result is the real numbers. Each is “the most economical of the things that meet the requirements”, and every other thing that meets them can be obtained from it in exactly one way. This is called a **universal construction**.

Section 3 of the fourth chapter of the *Theory of Sets* is devoted to it, under the name “universal mapping problems” [@bourbaki1970]. Bourbaki does not have the arrow as a basic concept. So each use has to begin by saying which kind of structure is meant and which correspondences count as preserving it, and then a very long criterion is needed to guarantee that the construction exists. The section lists many examples but does not check one by one that they meet the conditions of the criterion, and the later volumes hardly use it [@corry1992].

Category theory says it like this: from this object to each object that meets the requirements there is exactly one arrow. The free group and the number line with its gaps filled are both special cases of this sentence. Reversing the direction of the arrows gives another class, and “all the pairs” from @sec-structure belongs to that one. The properties common to each class are proved only once.

Both ways of writing can handle these examples. @sec-equivalence has already explained that the two are not fully equivalent. But as far as these examples go the content does not differ. What differs is the length of the writing, and whether one can see at a glance that the examples are the same thing. The historian of mathematics Corry made a point of comparing the two on this topic. He holds that Bourbaki’s concept of structure looks at its most clumsy here, while the formulation of category theory is complete and also extremely brief [@corry1992]. [record] This book has found no count of how many symbols each way needs, so all that can be said here is that “one side is clearly more convenient”.

## The cost of translation {#sec-co-translation}

Here are the results of this chapter side by side:

:::: {.table #tbl-costs title="How much costs can differ"}
| What is compared | How large the difference can be | Basis |
|---|---|---|
| Shortest descriptions, any program allowed | A fixed number | The invariance theorem |
| Shortest descriptions, only one’s own notation | No upper bound | Tally marks and decimal notation |
| Length of proofs when only the vocabulary changes | Polynomial | Translation line by line |
| Length of proofs when words that cannot be defined are added and no new sentence in the old words can be proved | A tower of exponentials, and only in one direction | GB and ZF |
| Length of proofs in resolution and with the textbook rules | Exponential | Haken, Buss |
| Length of proofs with lemmas and without | A tower of exponentials | Statman, Orevkov |
| How fast people reach conclusions from diagrams and from text | No general result; it depends on the task | Larkin and Simon |
::::

One thread runs through @tbl-costs. To call translation cheap here means that the translated text is not much longer than the original and that finding it takes no effort. Between tally marks and decimal notation the rule of translation is simple, but the translated text can be too long to write down, so this translation counts as expensive. In this sense, wherever translation is cheap the difference is small, and where the difference is enormous translation itself is expensive too. When a proof that uses lemmas is translated into a system that has none, each use has to be written out again. The reason is this: if it is cheap to translate proofs in B into proofs in A, then people who use A can simply find a proof in B first and translate it, and A will not be much worse than B.

So the answer to the question “does it still matter which structure is used?” is: it depends on the cost of translation. [judgment]

- If translation is cheap, it makes little difference which one is used, and there is not much point in arguing about which is better.
- If translation is expensive, the choice matters a great deal. A good method on one side is of no use on the other.

The “cost of translation” will come back again and again in later chapters. In @sec-lockin it decides whether people will give up an old structure. In @sec-waysout it decides whether a new structure can come over from somewhere else.

## Limits of this chapter {#sec-co-limits}

The theorems speak of the worst case, and of the trend as problems grow larger and larger. That pigeons and holes are hard for resolution does not mean that every problem it meets is hard, and working solvers settle large numbers of problems every day. For the pigeon problem itself, there is a proven lower bound that exceeds the fourth-power proof above only when the number of holes comes close to a thousand. In the other direction, “the difference is only polynomial” does not guarantee that the two are equally convenient for people.

More important, the link between the length of a proof and the effort of a person is only a loose one. A long and repetitive proof may be easier to read than a short and ingenious one. What this chapter can establish is that equivalence does not guarantee ease, and that the difference can be very large. How large it is in a particular field can only be found out case by case.

## Side topic: Gödel’s speed-up theorem {#sec-co-speedup}

At the words “in another system the proof will be much shorter”, many people think of a short paper by Gödel from 1936 [@godel1936]. He pointed out that when a system of arithmetic is replaced by a stronger one, a level higher, the proofs of some theorems become much shorter, and that examples can be found for any amount of shortening one asks for. He gave no proof. A complete proof, with length counted in steps of inference, was not published until 1994, by Buss [@buss1994]. [theorem]

This theorem compares two systems, one weak and one strong. The strong one has more axioms and can prove more theorems, and it is not equivalent to the weak one. So the theorem cannot be used to show that “equivalent structures have different costs”. For equivalent structures, the examples to use are the pigeons and the lemmas above.

What it shows is something else: adding axioms has two benefits. One is that things can be proved that could not be proved before. The other is that things that could already be proved become much shorter to prove. Even if every theorem one wants can already be proved in principle, adding an axiom may still be worth it.

## Side topic: A model of the rate of discovery {#sec-co-rate}

If a structure is easier to use, people find new results in it faster. How large is this benefit? A very small model gives an idea.

Let the two structures A and B be equivalent. Every year $\lambda_A$ results are found in A and $\lambda_B$ in B, where $\lambda_B$ is the larger, and no result is found on both sides. Each result is worth 1 to a user. Translating a result from the other side costs $c$; when $c$ is greater than 1, translating is not worth it.

Those who use A gain, each year, the $\lambda_A$ results of their own side and a further $\lambda_B(1-c)$ from translation. Those who use B gain $\lambda_B$ and a further $\lambda_A(1-c)$. The difference between the two is
$$
\varepsilon = c\,(\lambda_B - \lambda_A), \qquad 0 \le c \le 1 .
$$ {#eq-co-rate}

When $c$ is greater than 1 nobody translates, and the difference is $\lambda_B - \lambda_A$. [model]

@eq-co-rate says that faster discovery is not in itself a large benefit. It has to be multiplied by the cost of translation. When translation takes almost no effort, $c$ is close to 0. Then however fast B is, those who stay with A lose almost nothing, because they can take over the results of B at any time.

This gives the cost of translation two sides. When translation is cheap, people gain much from elsewhere: there is little to stop them from switching to another structure, and also little to make them switch. When it is expensive, the benefit of switching is large, but those who switch pay more for every collaboration. @sec-lockin puts the two sides into one calculation.
