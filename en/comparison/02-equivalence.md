---
status: done
synopsis: Whether two ways of writing count as one structure depends on what a translation is allowed to do. There are four levels, from strict to loose.
---
# Equivalence: When Two Structures Are the Same {#sec-equivalence}

The plane geometry taught in school has two basic kinds of thing: points and lines. When Hilbert rewrote the axioms of geometry in 1899, the part about the plane also started from these two, points and lines [@hilbert1899].

Tarski wrote it in another way. In his geometry every letter stands for a point, and lines are never mentioned separately [@tarski1999]. To say “C is on the line AB”, Tarski says that one of the three points A, B and C lies between the other two. Much of what plane geometry says about lines can be turned into statements about points.

Others have gone the opposite way. In 1975 Schwabhäuser and Szczerba studied a way of writing that speaks only of lines [@schwabhauser1975]. Every letter stands for a line, and points never appear. In the plane only two things need to be spoken of: whether two lines are perpendicular, and whether three lines meet at one point. To say “a point”, one says two lines that meet.

Do these three ways of writing describe one geometry, or three?

Intuition says that they describe one. But their objects are not the same: one has only points in it, one has only lines, and one has both. By the definition in @sec-structure, if the objects differ, the structures differ. So the statement “it is the same geometry” needs a meaning wider than “the same objects and the same operations”. This chapter looks for that meaning.

## From two tables to two theories {#sec-eq-theories}

@sec-structure compared two particular tables. They matched once the names were changed, and this was called isomorphism. What is compared now is two **theories**.

A theory is a collection of sentences written in a fixed vocabulary. The vocabulary settles what can be talked about, and the sentences settle what must hold. The theory of “less than”, for example, has only one word in its vocabulary, <, and it has three sentences: nothing is less than itself; if a is less than b and b is less than c, then a is less than c; of any two different things, one is always less than the other.

A particular thing that satisfies a theory is called a **model** of it. The integers arranged by size are one model, and the names in a telephone book arranged in order are another. One theory can have many models, and these need not be isomorphic to one another.

So there are two questions, and they should be kept apart:

- When do two models count as the same? The answer is isomorphism.
- When do two theories count as the same? The answer depends on translation.

## Translation and the round trip {#sec-eq-translation}

“Less than” can also be replaced by “at most”. The new theory has only one word, ≤. Each side can be defined by means of the other:

- $x \le y$ means $x < y$ or $x = y$;
- $x < y$ means $x \le y$ and $x \ne y$.

Putting every sentence of one side into the vocabulary of the other is translation. After translation, what could be proved before can still be proved.

A good translation also has to lead back to the start after a round trip. Begin with $x < y$. Translated, it is “$x \le y$ and $x \ne y$”. Translated back, it is “($x < y$ or $x = y$) and $x \ne y$”. This sentence is wordier than the original, but it says the same thing as $x < y$. When both round trips lead back to the start, neither side has said anything more, and neither has said anything less.

Another pair of this kind is found between logic and algebra. A Boolean algebra speaks of “and”, “or” and “not”, and a Boolean ring speaks of addition and multiplication. Let the product of two things be “and”, and let their sum be “exactly one of them holds”, and one side has been translated into the other. In the other direction, “not” is adding 1, and “or” is $x + y + xy$. Stone pointed out this connection in the 1930s [@stone1936]. From then on, tools first used in algebra could be used to study logic.

## Four levels of equivalence {#sec-eq-levels}

Logicians divide equivalence into several levels according to what a translation is allowed to do. Four levels are listed below, from strict to loose.

:::: {.table #tbl-levels title="Four levels of equivalence"}
| Equivalence | What a translation is allowed to do | Example |
|---|---|---|
| Logical equivalence | the vocabulary is the same, and each collection of sentences follows from the other | two sets of axioms for the same theory |
| Definitional equivalence | define new relations and operations in the old vocabulary | “less than” and “at most”; Boolean algebras and Boolean rings |
| Morita equivalence | also make new kinds of objects out of the old objects | the geometry of points alone and the geometry of lines alone |
| Categorical equivalence | the content is not looked at, only whether the arrows between models match | the two rows of switches below |
::::

Each level includes the level above it, and each has examples that do not belong to the level above. [theorem] The relations among the last three levels were set out clearly by Barrett and Halvorson in a paper of 2016 [@barrett2016]. The exact statements are in [Appendix B](@@ROOT@@en/appendix/b-theorems.html).

### Why the third level is needed {#sec-eq-morita}

The example of points and lines gets stuck at the second level. Definitional equivalence allows new relations to be added, but the objects cannot change: whatever things there are in a model, after translation there are still exactly those things.

A small example is enough to show the problem. Plane geometry has a few most basic rules: exactly one line passes through any two points; through a point that is not on a line, exactly one line passes that does not meet the first; there are at least three points that are not on one line. The smallest “plane” that obeys these rules has only 4 points and 6 lines: joining the four points two by two gives exactly six lines, and two lines with no point in common count as parallel.

Now speak only of points, and this plane has 4 things in it. Speak only of lines, and it has 6. If the two ways of writing were definitionally equivalent, the theory that speaks only of points should also have a model with exactly 6 things in it. But if such a plane has only finitely many points, their number is always a square number, 4, 9, 16, and never 6. So for this most basic geometry the two ways of writing are not definitionally equivalent. [theorem]

Intuition still says that they are about the same thing, because lines can be **made** out of points: take any two different points and call this pair of points a line; when the four points of two pairs all lie on one straight line, the two pairs count as the same line. Points can also be made out of lines, and @fig-pencils shows how.

```{figure}
//| figure: pencils
//| label: fig-pencils
//| fig-cap: "Without points, one can still talk about points: a pair of lines that meet stands for a point, and when three lines meet in one place, any two of their pairs count as the same point. Switch to “points only” to see how points, in turn, can stand for lines."
```

This way of making things uses the three things of @sec-structure. First it says what the new objects are, namely pairs of lines. Then it says when they count as the same, namely when they meet in the same place. If a translation is allowed to make new objects like this, the result is the third level, Morita equivalence. In 2017 Barrett and Halvorson showed that the geometry of points alone and the geometry of lines alone are equivalent at this level [@barrett2017]. [theorem]

The mathematics in common use makes new objects in this way everywhere. A fraction is a pair of integers, and two pairs count as the same when cross-multiplying gives equal results. The integers and the rational numbers can both be made in this way out of the natural numbers. The complex numbers are simpler still: a complex number is a pair of real numbers.

### What the fourth level misses {#sec-eq-categorical}

The fourth level no longer looks at what a theory says. It takes all the models of a theory as objects and a certain kind of map between models as arrows, which gives a category. Then it asks only whether the arrows of the two categories match. The demand on these maps is strict: whatever can be said in the vocabulary of the theory must be true before the map exactly when it is true after it.

This misses something. Imagine two rows of switches, each with infinitely many switches, numbered 0, 1, 2 and so on without end [@barrett2016].

- The first row has no rule. Each switch can be turned on or off freely.
- The second row has one rule: once switch 0 is on, all the others must be on.

Each setting of the switches is a model. There are no arrows between different settings, so the category on either side is just a collection of points with no connections between them. The two sides also have equally many points, as many as there are real numbers. So the two categories are equivalent.

Yet the two sets of rules are plainly different. In the second row the one sentence “switch 0 is on” settles all the switches. In the first row any one sentence can mention only finitely many switches, and cannot settle the rest. A translation has to turn one sentence into one sentence, and this sentence of the second row has no counterpart in the first. So the two are not equivalent at the third level. [theorem]

The loosest level cannot see “how much one sentence can say”. Which level is needed depends on what matters to the question. If only the connections between models matter, the fourth level is enough. If it matters what can be said, the third level or a stricter one has to be used.

## Relations weaker than equivalence {#sec-eq-weaker}

Three relations are often called “equivalence” and are in fact much weaker.

**The same consistency strength.** A theory is called consistent if no contradiction can be derived from it. Two theories have the same consistency strength if it can be proved by very elementary means that when no contradiction can be derived from one, none can be derived from the other. The set theories ZF and ZFC are an example, and the second has one axiom more than the first, the axiom of choice. In 1938 Gödel proved that, provided ZF does not contradict itself, adding the axiom of choice brings no contradiction either [@godel1938]. But ZFC can prove that every vector space has a basis, and ZF, provided it does not contradict itself, cannot [@blass1984; @cohen1963]. [theorem] The two are equally safe, but they do not say equally much.

**Each can interpret the other.** Within ZF it is possible to pick out some of the sets, called the constructible sets, and for them every axiom of ZFC holds. In the other direction, ZFC of course contains ZF. Each side can act out the other inside itself. But if we start from ZF, translate across and then translate back, we get only the part that was picked out, and we are not back at the start. Other translations do no better: in 2016 Enayat proved that two theories that contain ZF, unless they are the same theory, have no pair of translations whose round trips both lead back to the start [@enayat2016]. [theorem]

**Used for the same work.** Set theory and type theory can both serve as a foundation for mathematics, and they are often called two equivalent foundations. Strictly speaking, this statement does not hold. Take the type theory used by the proof assistant Lean as an example. In 2019 Carneiro showed that Lean, as it was then, had the same consistency strength as “ZFC with any finite number of inaccessible cardinals added”. Carneiro proved one direction, and took the other from an earlier construction by Werner [@carneiro2019]. Inaccessible cardinals are certain very large sets, and ZFC itself cannot prove that they exist. [theorem] So this Lean is stronger than ZFC: it can prove that ZFC does not contradict itself, and ZFC, provided it is consistent, cannot prove this. Even when the consistency strength is the same, that shows only that the two sides are equally safe. Their vocabularies are different, and so is what they can express.

:::: {.table #tbl-weaker title="Three relations often taken for equivalence"}
| What is said | What it does guarantee | What it does not guarantee |
|---|---|---|
| the same consistency strength | if one side does not contradict itself, neither does the other | that the same theorems can be proved |
| each can interpret the other | each can act out the other inside itself | that a round trip leads back to the start |
| used for the same work | that both are good enough for the people who use them | any of the above |
::::

One relation lies between mutual interpretation and definitional equivalence: each side interprets the other, and both round trips lead back to the start. It is stronger than each being able to interpret the other, and looser than definitional equivalence, because it allows several old objects together to stand for one new object. This is the relation that, as said above, ZF and ZFC cannot have.

Keeping these relations apart will be useful later. Before saying that a field of study “has changed its structure” or “has only changed its wording”, one has to say at which level the comparison is made.

## Which results survive a change of foundations {#sec-eq-survive}

The various foundations are not equivalent to one another. Can a theorem, then, stop being true because the foundation has been changed?

That depends on what the theorem is about. The closer it is to calculation, the less it is affected. The cases below begin with the least affected.

**Things that a single calculation settles.** 97 is a prime number; a certain program stops within 100 steps. To know such things, one only has to do the calculation once. All foundations that can do basic arithmetic and prove nothing false give the same answers about them. [theorem]

**Conclusions that come with an algorithm.** Some mathematicians do not accept that “a sentence is either true or false” may be used freely. They reason with one rule fewer, and this is called intuitionistic logic. When the arithmetic of the natural numbers is done with each of the two sets of rules, they do not prove equally many sentences. But for one class of sentences the two sides are exactly the same: for every $x$ there is a $y$ such that a certain relation, which can be checked directly, holds [@friedman1978]. [theorem] An example is “for every number there is a prime larger than it”. So when a sentence of this kind has been proved with the usual rules, there is no need to worry. It can also be proved with one rule fewer, and this gives a method for finding $y$ from $x$.

**Sentences about the natural numbers.** Add the axiom of choice to the set theory ZF, and then the generalized continuum hypothesis as well, and many new conclusions about infinite sets can be proved. But among the sentences that speak only of natural numbers, not a single new one can be proved. However the proof of such a sentence uses the axiom of choice, it can always be rewritten as a proof that does without it [@kreisel1956]. [theorem] The reason is the constructible sets described above: in that part both axioms hold, and the natural numbers are exactly the same as the original ones, so a sentence about the natural numbers is true inside that part exactly when it is true outside.

**Sentences about infinite sets.** This is where the foundation begins to matter. Does every vector space have a basis? Is there a set of real numbers whose size lies between that of a countable set and that of all the real numbers? If the foundation is changed, the answers may be different.

:::: {.table #tbl-survive title="Which results are affected when the foundation changes"}
| What the result is about | After a change of foundation |
|---|---|
| things that a single calculation settles | unchanged |
| for every $x$ there is a $y$ that can be checked | the usual rules and the intuitionistic rules give the same results |
| any sentence about the natural numbers | the same results with or without the axiom of choice; adding stronger axioms may give more |
| sentences about infinite sets | may be different |
::::

The second half of the third row needs an explanation. Axioms which say that very large infinite sets exist do prove some new sentences about the natural numbers, for example “ZFC does not contradict itself”. This sentence says that no number is the number of a proof that derives a contradiction, so it speaks of the natural numbers.

So the statement “mathematics depends on which foundation is chosen” has to be taken one layer at a time. The mathematics that most people use (keeping accounts, engineering calculations, cryptography, the numerical values in physics) lies close to the upper rows. The disputes about changing the foundation take place mainly in the bottom row. [judgment] This is also one reason why several foundations that are not equivalent to one another can exist side by side for a long time: the part that everyone shares is the same everywhere.

## Are Bourbaki and category theory equivalent? {#sec-eq-bourbaki}

Back to the question left by the previous chapter: is writing structure with sets the same thing as writing structure with arrows?

Going from Bourbaki to categories is not hard. Take all the examples of a certain kind of structure as the objects, then say which maps count as arrows, and the result is a category. The second step is a separate choice, which Bourbaki’s definition itself does not settle. Going this way loses the differences in how things are written. Boolean algebras and Boolean rings with a 1 give two categories that match completely, and the arrows do not show whether “or” or addition was used to begin with.

Going the other way does not always work.

First, what the other way means. Given a category, can we find a set for each object, and for each arrow a map between sets? There are two requirements: when arrows are joined, the maps are joined in the same way; and different arrows between two objects give different maps. If we can do this, the category can be seen as “some sets and the maps between them”, and Bourbaki’s way of writing covers it.

In 1970 Freyd proved that for one very commonly used category this cannot be done [@freyd1970]. Its objects are spaces with one chosen point, and its arrows are continuous maps that keep this point, but two maps count as the same arrow whenever one can be continuously deformed into the other. Mathematicians who study shapes use it every day. Freyd’s conclusion is that however sets are picked for it, there are always two different arrows that get mixed up. [theorem] The trouble again lies in “what counts as the same”. Once many maps have been counted as one, there is no longer a consistent way to see the remaining arrows as maps between sets. Another of the causes is that the size of the spaces is not limited. If only spaces put together from finitely many pieces are used, such sets can be found.

On the other hand, category theory has not freed itself of sets either. A category that is not too large can itself be seen as a structure in Bourbaki’s sense: a set made up of all the arrows, together with the operation of “joining”. The difficulty lies in “not too large”. The category made up of all groups has so many arrows that they do not fit into one set, and to talk about it within Bourbaki’s framework, further axioms have to be added. The method that Grothendieck and colleagues later adopted was to assume that there are sets large enough, called universes.

So the two ways of writing agree in many places, but they are not equivalent. [judgment] Changing from one to the other brings something new, and it also has a price, which is to alter the foundations. Adopting category theory cannot be counted as a change of wording, and @sec-lockin will take this up again.

## An equivalence in physics {#sec-eq-quantum}

From 1925 to 1926, two theories that describe the atom appeared at almost the same time. Heisenberg and colleagues used matrices, that is, numbers arranged in a square array, and meant to use only quantities that can be observed. Schrödinger used waves, and what he wrote down was a differential equation. The two ways of writing seemed to have nothing in common, yet the energies they gave for the hydrogen atom were the same.

In the spring of 1926 Schrödinger published an article that explained how his own waves can be used to make Heisenberg’s matrices, and held that the reverse is possible too [@schrodinger1926]. Since then textbooks have often said that the two theories were proved equivalent in 1926.

In 1997 the philosopher of science Muller examined the papers of the time again and argued that this account is not accurate [@muller1997]. What the two theories could say at the time was not quite the same: matrix mechanics did not yet have a way to describe what state a system is in at a given moment, and wave mechanics had not yet explained how a system changes over time. Schrödinger made the matrices from the waves, and also claimed that the reverse is equally possible, but Muller holds that this other half was not proved. Only when von Neumann put both sides into one larger framework, in a book of 1932, did the equivalence have an exact meaning. [record]

Two things in this example deserve attention. First, people believed in the equivalence before they could say clearly which kind of equivalence it was. Second, both sides of the equivalence were changing. In Muller’s view they were not equivalent at the start. In the years that followed, each side added some things and dropped some things, and only then did they become equivalent in von Neumann’s sense.

## What equivalence does not tell us {#sec-eq-unasked}

The first three levels of equivalence ask only whether a translation is possible, and the fourth does not ask even that. None of them asks how much effort the translation takes, or how long the sentences are after it.

Computer science has a familiar example. In the 1930s Turing, Church and others each gave a definition of “computable”, and it was soon proved that these definitions mark out the same range [@turing1936]. [theorem] If memory is not limited, the programming languages in common use today can also all compute the same functions. But nobody concludes from this that it does not matter which language a program is written in. The same thing may be done in ten lines in one language and may need a thousand in another.

Geometry is like this too. Speaking only of points, one can still say “three lines meet in one place”, but this one sentence needs six points, and it also has to say that a seventh point lies on the lines through all three pairs at once. Every sentence can be translated, and every sentence that mentions lines becomes longer.

“Can it be reached?” and “How far is it?” are two questions. This chapter has answered the first, and @sec-cost discusses the second.

## Limits of this chapter {#sec-eq-limits}

The four levels of equivalence are all defined for theories written with complete precision. No field of study is written out in this way, so statements such as “the two schools differ only in wording” can only be taken as analogies. Even in physics it is often disputed whether two ways of writing are equivalent, and the dispute often lies in what a translation is allowed to do. What this chapter can offer is a question to press: you say they are the same, but at which level are they the same?

## Side topic: The univalence axiom {#sec-eq-univalence}

Mathematicians are used to treating isomorphic things as one and the same, but set theory does not allow this: the two versions of “2” at the start of @sec-structure are different sets in set theory. The usual practice is to take care to speak only of properties that isomorphism leaves unchanged, and to make repairs when something goes wrong.

Around 2009 Voevodsky proposed a new axiom that writes this habit into the foundation itself. It is used in type theory and is called the **univalence axiom**. Roughly, it says that for two types to be equal is exactly for them to be equivalent [@awodey2014]. With this axiom, whatever is proved for one type carries over automatically to every type equivalent to it, and no separate check is needed.

What this changes is once again “what counts as the same”. The price is that “equal” now has content: two types can be equal in more than one way, just as the four corners of a square can be matched with themselves in more than one way. [Chapter 31](https://changkun.de/axiom-of-choice/en/ch31.html) of the author’s *The Axiom of Choice* explains this type theory and how it is related to the axiom of choice.

## Side topic: Theories that interpret each other {#sec-eq-interpretation}

The arithmetic of the natural numbers and the theory of finite sets seem to be about two kinds of thing, but they can be translated into each other. The method was given by Ackermann in 1937, and it uses binary notation [@ackermann1937].

Write a natural number in binary and number its places from right to left, starting from 0. The rule is that when a place holds a 1, the number of that place is an “element”. For example, 11 is written 1011. Places 0, 1 and 3 hold a 1, so 11 is the set {0, 1, 3}. No place of 0 holds a 1, so 0 is the empty set.

In this way every natural number is a finite set, and its elements are again natural numbers, which means that they are again finite sets. The sets at the start of @sec-structure can all be found here:

- 1 holds a 1 only in place 0, so it is {0}, which is {∅};
- 2 is written 10, so it is {1}, which is {{∅}}, Zermelo’s 2;
- 3 is written 11, so it is {0, 1}, which is {∅, {∅}}, von Neumann’s 2;
- von Neumann’s 3 is {0, 1, 3}, which is exactly the 11 above.

In the other direction, the natural numbers can also be made inside the finite sets. Whether a round trip leads back to the start depends on how the theory of finite sets is written. Replace the axiom of infinity in ZF by its negation. Add one more axiom, which guarantees that every set is contained in some set where “the elements of elements are again elements”. In 2007 Kaye and Wong showed that both round trips then lead back to the start [@kaye2007]. It was later proved that without this one axiom no translation will do [@enayat2011]. [theorem] The difference is a single inconspicuous axiom. With it, both round trips lead back to the start; without it, no translation leads back there.

Putting one set theory inside another in order to interpret it is the main tool for studying the axiom of choice and the continuum hypothesis. [Chapter 37](https://changkun.de/axiom-of-choice/en/ch37.html) of *The Axiom of Choice* discusses what this practice means for the question “which set theory is true”.
