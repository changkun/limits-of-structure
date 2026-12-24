---
status: done
synopsis: Three things settle a structure. They are which objects there are, which operations are allowed, and what counts as the same.
---
# What a Structure Is: Objects, Operations and Equality {#sec-structure}

What is the number 2?

A schoolchild holds up two fingers. At the beginning of the 20th century mathematicians wanted a stricter answer, because they meant to build all of mathematics again from “sets” alone. A set is some things put together and seen as one whole, and ∅ stands for the empty set, into which nothing has been put. If everything is to be made from sets, numbers are no exception.

Zermelo’s construction wraps one layer around another: 0 is ∅, 1 is {∅}, 2 is {{∅}}, 3 is {{{∅}}}. Von Neumann’s construction gathers up all the numbers that came before: 0 is ∅, 1 is {∅}, 2 is {∅, {∅}}, 3 is {∅, {∅}, {∅, {∅}}}. Both constructions have a 0, both know which number comes next after each number, both can define addition and multiplication, and the results they calculate are the same.

Now a strange question: is 1 an element of 3? In Zermelo’s construction it is not, because the only thing in 3 is 2. In von Neumann’s it is. The two answers cannot both be right, yet mathematicians do not worry about this. Addition, subtraction, multiplication and division, prime numbers, equations: none of them needs the answer.

In 1965 the philosopher Benacerraf used a question of the same kind to show that numbers cannot be any particular sets [@benacerraf1965]. That both constructions work shows that what really matters is what they have in common: there is a starting point, each number is followed by exactly one next number, and the counting goes on without end. As for what each number “is made of”, nothing is lost by making it in another way.

This chapter sets out to make “what they have in common” clear. It is what this book calls a structure.

## One structure in different forms {#sec-st-same}

Take a smaller example. Lay a square piece of paper on the table and turn it around its center so that after the turn it still covers the place where it was. There are only four such turns: by 0°, 90°, 180° and 270°. A square can also be flipped over, which makes eight moves in all, but here we look only at the turns. A turn of 90° followed by a turn of 180° makes a turn of 270°, and one more turn of 90° brings the paper back to where it started.

Now look at something else. Add with only the four numbers 0, 1, 2 and 3, and take away 4 whenever the sum reaches 4. 1 plus 2 is 3, and 3 plus 1 is 0.

The paper has nothing to do with the numbers, yet the two work in exactly the same way. Rename 0° as 0, 90° as 1, 180° as 2 and 270° as 3, and one table turns into the other. @fig-fourturns puts the two tables side by side. Whichever cell is chosen, the two sides always match.

```{figure}
//| figure: fourturns
//| label: fig-fourturns
//| fig-cap: "On the left are the turns, on the right another operation. The row is what is done first, the column is what is done next, and the cell holds the combined result. Cells are shaded lighter or darker by the place of the result in the order of the headings. Addition and multiplication have the same pattern as the left side, and the rectangle has a different one."
```

The figure holds a third example: multiplication of the four numbers 1, i, −1 and −i, where i is a square root of −1. Its pattern is the same too. So these three things have one structure, and differ only in names.

Choose “rectangle” and things change. A rectangular piece of paper also has four moves that bring it back to its own place: leaving it still, flipping it left to right, flipping it top to bottom, and turning it by half a turn. The number of moves is the same, but here each move done twice leads back to the start. For the square, a turn of 90° done twice is a turn of 180°, which does not lead back to the start. So however the names are changed, the two tables cannot be made to match. The numbers agree, and the structures differ.

When a change of names is enough to make two things match completely, mathematics calls them **isomorphic**, which means having the same shape. If two things are isomorphic, a conclusion worked out for one becomes, with the names changed, a conclusion about the other.

## Proved once, used in many places {#sec-st-once}

Recognizing an isomorphism has a direct benefit: a thing proved once can be used in every isomorphic example.

Four turns of 90° in a row lead back to the start. Four 1s added in a row, 1 + 1 + 1 + 1, with 4 taken away when the sum reaches 4, give 0. Four i’s multiplied in a row give 1. These three statements can be checked one by one, and they can also be proved together.

::: {.proof title="Any move done four times in a row is the same as doing nothing"}
Call the four things $a, b, c, d$. Any two of them combined give one of the four again. The operation allows parentheses to be placed freely, the order to be changed, and a step to be undone.

Choose any one of them and call it $g$. Multiply each of the four by $g$, which gives $ga, gb, gc, gd$. These four results are all different, because if two of them were the same, undoing $g$ would make the original two the same as well. So they are still the original four things, only in another order.

Multiply all four things together. The order does not affect the result, so
$$
abcd = (ga)(gb)(gc)(gd) = g^4 \cdot abcd .
$$
Undo $abcd$ on both sides, and what remains is that $g^4$ equals “doing nothing”.
:::

The proof does not mention paper, and it does not mention numbers. It uses only four things and an operation whose results stay among the four, and which allows parentheses to be placed freely, the order to be changed, and a step to be undone. The four moves of the rectangle meet these conditions too, so the same proof holds for the rectangle, although its table is not the same as the square’s. [theorem]

This is the benefit of looking only at structure. We know a little less about the things, and the conclusion can be used more widely.

## Three things: objects, operations and equality {#sec-st-three}

Each of the examples above settles three things.

- **Which objects there are.** The four turns, or the four numbers 0, 1, 2 and 3.
- **Which operations are allowed.** Doing two moves one after the other, or adding and taking away 4 when the sum reaches 4.
- **What counts as the same.** A turn of 360° and a turn of 0° count as one move, and 1 plus 3 and 0 count as one number.

The third is easy to miss. Turning by 360° and not turning at all are plainly different as processes. There are just four turns only because these two are declared to be the same; without that rule there would be infinitely many. The number written 007 and the number written 7 are also one number only because of a convention: two strings of digits count as the same if they agree once the leading zeros are removed.

::: {.definition #def-structure title="Structure"}
A **structure**, as this book uses the word, is settled by three things: which objects there are, which operations on them are allowed, and what counts as the same.
:::

:::: {.table #tbl-structures title="What five structures settle"}
| Structure | Which objects there are | Which operations are allowed | What counts as the same |
|---|---|---|---|
| Decimal notation | strings of digits | the written methods of addition and multiplication | agreeing once the leading zeros are removed |
| The turns of a square | the four turns | doing two in a row | the same final position |
| Plane geometry | points and lines | the reasoning the axioms allow | congruent, or similar |
| A field of study | the accepted objects of study | the accepted methods and evidence | the accepted classification |
| A programming interface | the data that can be passed | the functions that can be called | the same behavior |
::::

The first three rows of @tbl-structures can be written out rigorously in mathematics. The last two are an analogy: no field of study has a complete list that says which methods count, and yet people know roughly. A reviewer for a medical journal does not accept “I dreamed that it works” as evidence, and a software engineer knows which functions may be called. [judgment] What this book discusses is how fields of study stall, so it needs the last two rows. But there is one rule: a theorem proved for the first three rows cannot be carried over directly to the last two.

To settle a structure by three things is to admit that everything else is left out. What 2 is made of is left out. Whether the paper is red or white is left out too. These distinctions are given up on purpose, so that the conclusions can be used in many places. But giving them up also has a price: inside a structure, a distinction that was not laid down cannot be seen. @sec-limits returns to this point.

## How equality constrains the operations {#sec-st-equality}

The three things are not independent of one another. Once it is settled what counts as the same, some operations can no longer be used.

Fractions are a familiar example. 1/2 and 2/4 count as the same number, so the same operation on them should also give the same result. Addition is no problem: 1/2 plus 1/3 is 5/6, and 2/4 plus 1/3 is also 5/6.

Some beginners add numerator to numerator and denominator to denominator. Then 1/2 plus 1/3 gives 2/5, and 2/4 plus 1/3 gives 3/7, so one number has led to two results. This “addition” is therefore not an operation on fractions, only an operation on pairs of integers. The same goes for “take the numerator”. The numerator of 1/2 is 1 and the numerator of 2/4 is 2, so a fraction has no single numerator to take.

In the other direction, when the rule for equality changes, what can be talked about changes with it. Chemistry has an example. Elements were once told apart by the weight of their atoms. At the beginning of the 20th century it was found that some atoms differ in weight and yet cannot be told apart at all by their chemical properties. In 1913 Soddy said that they occupy the same place in the periodic table and therefore called them isotopes, which means just that, the same place, though Soddy still counted them as different elements [@soddy1913]. Later the charge of the nucleus became the standard for telling elements apart, and they became several kinds of atom of one element. Tellurium is heavier than iodine but comes before it, and this old puzzle of the periodic table now had an explanation as well. [record] The atoms were still the same atoms. What had changed was what counts as the same.

## What can be seen inside a structure {#sec-st-visible}

A distinction that was not laid down cannot be seen. This statement can be made very precise, and one can calculate with it.

Go back to the square. Lay down only which of the four corners are adjacent to which, and ask whether any one corner can be singled out. It cannot. Turn the square by 90°, and corners that were adjacent are still adjacent, while every corner has moved to the place of the next one. If a property can be stated by means of “adjacent” and one corner has it, then the other three have it too. In this structure there is no difference between the four corners.

Differences between pairs of corners can be seen, however: some pairs are adjacent and some are not. No turn and no flip changes an adjacent pair into one that is not adjacent.

Now add one rule, and color one corner red. Of the eight moves only two preserve the red: leaving the square still, and flipping it along the diagonal through the red corner. So there is more to see: the red corner, the opposite corner, which is not adjacent to it, and its two neighbors. Between the two neighbors there is still no difference, because the flip exchanges them.

When rules are added, the number of moves that preserve them can only go down, never up, and the number of distinctions that can be seen can only go up, never down. [theorem] So the question can be turned around. To know what a structure cannot see, first find all its automorphisms, that is, all the rearrangements that preserve what was laid down. If some automorphism puts one thing in the place of another, there is no difference between the two in this structure.

In 1872 the geometer Klein used this method to put the various geometries in order [@klein1872]. [record] Each kind of geometry is a choice: a collection of transformations is fixed, and only what does not change under them is studied:

:::: {.table #tbl-klein title="The more transformations are allowed, the less can be seen"}
| Transformations allowed | What can be seen | What cannot be seen |
|---|---|---|
| moving, turning and flipping | lengths, angles, parallel lines | where a figure is, which way it faces |
| enlarging and shrinking as well | ratios of lengths, angles, parallel lines | length itself |
| stretching at a slant as well | parallel lines, ratios of lengths along one straight line | angles, the difference between a circle and an ellipse |
::::

It is not always bad that something cannot be seen. Only when length, too, is treated as something that cannot be seen is it possible to say “these two triangles are similar”.

One point needs care. Things that automorphisms exchange certainly cannot be told apart in words. Things that they do not exchange, however, cannot always be described in a sentence. If there are only finitely many things, the two agree: whatever all the automorphisms preserve can always be stated in a sentence. [theorem] If there are infinitely many, this is no longer certain, and @sec-ba-definitions gave an example with the natural numbers. The point becomes important in @sec-limits: what cannot be seen and what cannot be said are very close to each other, and they are not the same.

## Bourbaki’s way of writing structure {#sec-st-bourbaki}

How can “structure” itself be written as mathematics? In the 20th century there were two very influential ways of writing it.

The first comes from Bourbaki, the pen name shared by a group of French mathematicians. Their idea was to start from one or several sets and add things on top:

1. first there are sets, and what their elements are does not matter;
2. then some relations or operations are added, such as “less than”, “addition” or “close to”;
3. finally the conditions that these relations and operations must satisfy are written down, and these are called axioms.

In the article “The Architecture of Mathematics” they list three most basic kinds of structure, called mother structures [@bourbaki1948]:

- algebraic structures, which settle how to calculate, for example addition;
- order structures, which settle what comes before what, for example “less than”;
- topological structures, which settle what it means to be close, for example “a sequence of numbers gets closer and closer to a certain number”.

The real numbers carry all three at once: they can be added and multiplied, they can be compared in size, and one can speak of a sequence of numbers approaching a certain number. The three structures must also fit together. The sum of two positive numbers is still positive, which links calculation with size. Two numbers that are close to each other are still close after 1 is added to each, which links calculation with closeness. These links are what calculus uses.

They hoped in this way to draw a map of the whole of mathematics: at the bottom a few mother structures, above them the structures combined from these, and above those the particular theories, such as number theory and geometry. They also said themselves that the picture was only a rough sketch, and that the kinds of structure were not fixed.

In this way of writing, to understand a thing is to open it up and see what relations hold between the elements inside. In 1957, in the fourth chapter of the volume on set theory in the *Elements of Mathematics*, they gave a general definition of “structure” [@bourbaki1970]. It brings all the relations and operations that can be added to a set into a single format, and it is very long. The historian of mathematics Corry went through the series volume by volume and holds that this formal definition was put to almost no use in the later volumes, and that only the volume on topology uses it a little [@corry1992]. The “structure” of ordinary talk is a way of looking at questions. The “structure” of the formal definition is a tool that is seldom used. The two have the same name.

## Category theory’s way of writing structure {#sec-st-category}

The second way of writing appeared in the 1940s and is called category theory. It does not open objects up. It looks only at the **arrows** between them. An arrow stands for a connection from one object to another. Whoever uses it decides what exactly the connection is. For example, it may assign to each element of one set some element of another.

In the form generally used today, a category asks for only four things:

1. there are some objects and some arrows, and each arrow starts from one object and ends at one object;
2. two arrows that follow one another, the second starting where the first ends, can be joined into one;
3. when three arrows follow one another, joining the first two first and joining the last two first give the same result, which is called **associativity**;
4. each object has an arrow that “does nothing”, and joining it to another arrow leaves that arrow unchanged.

Nothing here asks what is inside an object. Categories were first proposed by Eilenberg and Mac Lane. In their paper of 1945 they even pointed out that objects play a secondary part and could be left out of the definition entirely, which would only be slightly less convenient [@eilenberg1945].

How, then, is an object recognized? By looking at which arrows there are between it and other objects. Take “a pair of things” as an example. The old way, in set theory, is first to choose a construction to represent the ordered pair $(a, b)$. A common one is $\{\{a\}, \{a, b\}\}$, and as with the number 2 at the start of this chapter there are many others, none of them more correct than the rest. In terms of arrows, let the first item be taken from $A$ and the second from $B$, and let $P$ be all the pairs. $P$ has two arrows: one goes to $A$ and takes out the first item, and one goes to $B$ and takes out the second. For any object $X$, as soon as an arrow to $A$ and an arrow to $B$ are given, there is exactly one arrow from $X$ to $P$ that fits them. Any two objects $P$ of which all this is true are isomorphic to each other. [theorem] What they hold inside no longer has to be asked.

This is true in general. Category theory has a basic theorem called the Yoneda lemma, and one consequence of it concerns two objects: if from every object the arrows to the first and the arrows to the second correspond one to one, and the correspondences are consistent with one another throughout, then the two are isomorphic. [theorem] An object can be determined by all its connections with other objects, and at most the name can differ.

The proof has only one idea: try the first object itself. From the first object to itself there is at least one arrow, the one that “does nothing”. By the assumption, it corresponds to an arrow from the first object to the second. In the same way, the arrow that “does nothing” from the second object to itself corresponds to an arrow from the second object to the first. Because the correspondences are consistent with one another, one can work out that a round trip along these two arrows leads back to the start from either side. @sec-ba-arrows shows this step with numbers and their sizes, and the full proof is in [Appendix F](@@ROOT@@en/appendix/f-proofs.html).

So nothing is lost by saying “look only at the connections, and leave the inside alone”: when there are enough connections, what the inside is like is settled too. The condition is that **all** the connections are looked at. If only some of them are looked at, it may be impossible to tell two different things apart. @sec-equivalence has two rows of switches whose rules are not the same, and looking only at the arrows between their models does not show it.

## What the axioms do {#sec-st-axioms}

Of the four requirements on a category, associativity looks the least necessary. Can it really make a difference whether the first two steps are done first or the last two?

It can. Rock, paper, scissors is an example. Let the “product” of two gestures be the one that wins, and let two equal gestures give that same gesture:

- (rock · paper) · scissors: of rock and paper, paper wins; of paper and scissors, scissors wins; the result is scissors;
- rock · (paper · scissors): of paper and scissors, scissors wins; of rock and scissors, rock wins; the result is rock.

Decimals in a computer behave like this too. In the commonly used double-precision format, (0.1 + 0.2) + 0.3 gives 0.6000000000000001, and 0.1 + (0.2 + 0.3) gives 0.6. Every step has to round, and the result can depend on which two numbers are rounded first.

What associativity buys is a freedom: the work can be done in segments. In a long chain of operations $a \cdot b \cdot c \cdot d$, the first half can be worked out first, or the second half, or two people can each work out one segment and then join the results. Without associativity, one has to say in advance how the chain is to be divided, and the result of a segment cannot be used on its own. When software engineers divide a large amount of data among many machines to add it up, they first have to make sure that the addition can be divided in this way, and with decimals they have to be careful about errors.

The turns of a square meet other requirements as well, and each of these also buys something.

| Requirement | What it buys | When it is dropped |
|---|---|---|
| the result of an operation is still an object | the next step can follow | halfway through, the operation is no longer defined |
| associativity | the work can be done in segments | the work must be done in the prescribed order |
| there is a “doing nothing” | one can say “nothing has changed”, and also “undo” | it is unclear what being back at the start means |
| every operation can be undone | equations can be solved backward | some steps, once taken, cannot be taken back |

The more axioms there are, the more can be done, and the fewer things satisfy them. To write down a structure is to choose a place between the two. [judgment] @sec-inheritance will use associativity again: what can be divided into segments is easier to pass on from generation to generation.

## How the two ways of writing differ {#sec-st-two}

Bourbaki and category theory both write down “structure”, and they look at it from opposite sides.

| | Bourbaki | Category theory |
|---|---|---|
| Where it starts | sets and the elements inside them | the arrows between objects |
| How it comes to understand a thing | it opens the thing up and looks at the relations between the elements | it looks at the thing’s connections with other things |
| When two things count as the same | the elements correspond one to one, and the relations match too | there is a pair of arrows, and both round trips lead back to the start |
| What it is good at | showing how a thing is built | showing that many things have the same connections among them |

For many everyday examples the two ways of writing say the same thing. Take sets with an operation, choose the maps that preserve the operation as the arrows, and the result is a category. So it is easy to think that category theory is only another way of saying what Bourbaki says.

Is it? To answer this, we first have to say clearly when two ways of writing count as “the same thing”. That is the subject of the next chapter.

## Limits of this chapter {#sec-st-limits}

To settle a structure by three things is a choice this book makes in order to compare different fields. It is wider than Bourbaki’s definition, and vaguer than the definition of a category. When it is applied to a field of study, “the accepted methods” change over time, and different people would write different lists. So when later chapters speak of the structure of a field, they try to come down to something concrete: a notation, a set of definitions, a licensing rule, a textbook.

## Side topic: What follows from weaker axioms {#sec-st-weaker}

Start from the fewest requirements and add them one at a time, and each class of objects along the way has a name.

- Requiring only that the result is still an object gives a magma. Rock, paper, scissors is a magma. Very little can be said about it, because every way of placing the parentheses may give a different result. For a product of four things there are 5 ways of placing them, and for ten things there are 4,862.
- Adding associativity gives a semigroup. An example is joining pieces of text end to end: when “struc”, “tur” and “al” are joined, it makes no difference which two are joined first.
- Adding “doing nothing” as well gives a monoid. In the example of text, “doing nothing” is joining on an empty piece of text.
- Requiring also that every operation can be undone gives a group. The turns of a square are a group. Joining text is not, because letters that have been joined on cannot be taken off.

A requirement can also be loosened a little, without being dropped. Associativity says that the results of the two orders are equal. Loosen this to say that the results are isomorphic, and state in what way they are isomorphic, and the outcome is a bicategory [@benabou1967]. Take the operation that puts the members of sets into pairs. Strictly speaking, $((a, b), c)$ and $(a, (b, c))$ are not the same thing, but there is an obvious correspondence between them. After this loosening one also has to check that these correspondences do not conflict with one another. When four things are joined there are five ways of placing the parentheses, and going around them by different routes has to lead to the same place. Loosening “equal” brings one more layer of things to look after.

## Side topic: Do structures exist? {#sec-st-existence}

If mathematics studies only structures, where are the structures themselves? Philosophers have several answers [@sepstructuralism].

- Shapiro holds that a structure is like a frame with many empty places. The frame itself exists, and the natural numbers are places in one such frame [@shapiro1997].
- Resnik also regards the objects of mathematics as positions in patterns, with no properties beyond the relations between the positions, but is unwilling to count the patterns themselves as objects of some kind [@resnik1997].
- Hellman does not accept that structures are things, and rewords “the natural numbers have a certain property” as follows: if a collection of things satisfies the axioms of the natural numbers, then it necessarily has this property, and it is possible for such a collection to exist [@hellman1989].

The three answers accept the same mathematical theorems, and this book does not choose among them. The psychologist Piaget proposed another connection, holding that in the development of children’s thinking one can see operations that correspond to the three mother structures [@piaget1970]. This is a hypothesis about development. It cannot be used to prove that mathematics must be divided into three mother structures. The mathematician Freudenthal made the criticism that Piaget trusted this classification of Bourbaki’s too much [@corry1992].
