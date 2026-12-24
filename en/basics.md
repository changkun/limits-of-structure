---
status: done
synopsis: The basics of logic, computation and category theory that the later chapters use, explained from the beginning. Every word is explained before it is used.
---
# Chapter 0. Groundwork: Sets, Proof, Computation and Arrows {#sec-basics}

The later chapters now and then use the basic concepts of several subjects: sets, logic, the theory of computation, category theory, and a little probability. This chapter explains them from the beginning. Every word is explained before it is used. Every section has one small problem that is worked out in full.

Readers who have studied these things can skip this chapter. Readers who have not can also read Chapter 1 first and come back when something is needed. @tbl-basics-use lists where each section is used.

:::: {.table #tbl-basics-use title="Where each section is used"}
| In this chapter | Mainly used in |
|---|---|
| Sets and correspondences | The whole book, first of all @sec-structure |
| Sentences and proof, models and truth, definitions | @sec-equivalence, @sec-cost, @sec-limits |
| Computation and numbering, theorems about systems themselves | @sec-limits, @sec-waysout |
| Length and growth | @sec-cost, @sec-lockin |
| Arrows | @sec-structure, @sec-equivalence, @sec-limits |
| Random processes | @sec-lockin, @sec-inheritance, Conclusion |
::::

## 0.1 Sets and correspondences {#sec-ba-sets}

A **set** is some things put together and seen as one whole, and the things in it are called its **elements**. $\{1, 2, 3\}$ is a set and 2 is an element of it, written $2 \in \{1, 2, 3\}$. Two sets with exactly the same elements are the same set. The order in which the elements are written does not count, and neither does repetition. The set with no elements at all is called the empty set and written ∅. If every element of $A$ is an element of $B$, then $A$ is called a **subset** of $B$.

Where order matters, one uses a **pair** $(a, b)$, whose first item is $a$ and whose second item is $b$. $(1, 2)$ and $(2, 1)$ are different pairs.

With pairs one can say exactly what a “relation” is. “Less than” among 1, 2 and 3 is a set of three pairs:
$$
\{(1, 2),\ (1, 3),\ (2, 3)\} .
$$
When a pair is in this set, we say that its first item is less than its second. Any set made up of pairs is called a **relation**. It does not need to have a name, and it does not need to make sense.

A **correspondence** from a set $A$ to a set $B$, also called a function or a map, assigns to each element of $A$ exactly one element of $B$. It is written $f : A \to B$. The element assigned to $a$ is written $f(a)$. If every element of $B$ is assigned to exactly one $a$, it is called a **one-to-one correspondence**. A one-to-one correspondence can be followed backwards.

One kind of relation is especially important. It says that two things “count as the same in the respect we care about”. On the face of a clock, 13 o’clock and 1 o’clock count as the same position, and so does 25 o’clock. Such a relation must meet three conditions: each thing counts as the same as itself; if $a$ counts as the same as $b$, then $b$ counts as the same as $a$; if $a$ counts as the same as $b$, and $b$ as the same as $c$, then $a$ counts as the same as $c$. A relation that meets these three conditions is called an **equivalence relation**. It divides all the things into groups, and everything within one group counts as the same. The face of a clock has 12 groups in all.

The last word is **isomorphism**. Let two sets each carry a relation. If there is a one-to-one correspondence such that two things on the left are related exactly when the two corresponding things on the right are related, the two sets are said to be isomorphic, and the correspondence is an isomorphism between them. After a change of names the two sides are exactly the same. An isomorphism from a thing to itself is called an **automorphism**. It is a rearrangement that moves the elements to other places and yet leaves no visible change.

**A worked problem.** Call the four corners of a square 1, 2, 3 and 4, in order. “Adjacent” is a relation: 1 and 2 are adjacent, 2 and 3 are adjacent, 3 and 4 are adjacent, 4 and 1 are adjacent. Are the following two rearrangements automorphisms?

- Each corner is replaced by the next: 1 by 2, 2 by 3, 3 by 4, and 4 by 1. Corners 1 and 2 are adjacent. After the replacement they are 2 and 3, which are still adjacent. The same goes for the other three pairs. Corners 1 and 3 are not adjacent. After the replacement they are 2 and 4, which are still not adjacent. So this is an automorphism.
- Only 1 and 2 are exchanged. Corners 4 and 1 are adjacent. After the exchange they are 4 and 2, which are not adjacent. So this is not an automorphism.

A square has eight such automorphisms in all: four turns and four flips.

## 0.2 Sentences and proof {#sec-ba-proof}

What is a proof? The answer that logicians give is a plain one: it is a series of sentences written on paper, and for each of them one can say where it comes from.

First it must be settled what may be written. A **vocabulary** lists the names, operations and relations that may be used, for example 0, addition and “less than”. With these, together with “and”, “or”, “not”, “if … then …”, “equals”, and also “for every $x$” and “there is an $x$”, one can write statements.

Some statements are complete in themselves, for example “for every $x$ there is a $y$ greater than $x$”. As soon as it is settled which things are being spoken of, it is either true or false. Such a statement is called a **sentence**. Other statements leave a blank, for example “$x$ is less than 3”. Only when some particular thing has been put in for $x$ can one ask whether it is true. A statement with one blank in it describes a property.

“For every” and “there is” cover only single things. They do not cover sets of things. A language of this kind is called a **first-order** language. Unless the book says otherwise, this is the kind it means.

Choose a vocabulary, then write down some sentences to start from, and the result is a **theory**. The sentences one starts from are called **axioms**.

The following theory has only one operation and one name. The operation is written $x \cdot y$ and the name is $e$. They can be thought of as “first do $x$, then do $y$” and “do nothing”. There are three axioms, which hold for every $x$, $y$ and $z$:

1. $(x \cdot y) \cdot z = x \cdot (y \cdot z)$;
2. $e \cdot x = x$;
3. $x \cdot e = x$.

A **proof** is a finite series of sentences, each of which is either an axiom or is obtained from earlier sentences by rules laid down in advance. The last sentence is the one that is proved, and it is called a **theorem**. The rules are plain as well. For example, a statement that holds for every $x$ still holds when $x$ is replaced by some particular thing. And from “A” and “if A, then B” one obtains “B”.

**A worked problem.** Prove that there is only one “do nothing”. That is, if $u$ has the same effect, so that $u \cdot x = x$ for every $x$, then $u = e$.

| Sentence | Where it comes from |
|---|---|
| For every $x$, $u \cdot x = x$ | The assumption of the problem, used here as an axiom |
| $u \cdot e = e$ | The sentence above, with $x$ replaced by $e$ |
| For every $x$, $x \cdot e = x$ | Axiom 3 |
| $u \cdot e = u$ | The sentence above, with $x$ replaced by $u$ |
| $u = e$ | The second and the fourth sentence: both things are equal to $u \cdot e$ |

There are five sentences, and each has a source. One does not need to know what $u$, $e$ and the operation really are. To check a proof like this takes no cleverness, only care, so the work can be given to a machine.

If a theory can prove both a sentence and its negation, we say that it **contradicts itself**. A theory that contradicts itself is of no use, because it can prove everything. Suppose it has proved “A” and “not A”, and let B be any sentence. From “A” one obtains “A or B”. Then “not A” removes the first half, which leaves “B”. A theory that does not contradict itself is also called **consistent**.

There are sentences for which a theory can prove neither the sentence nor its negation. Such a sentence is said to be **independent** of the theory. How can one ever know that a sentence is independent? Trying out proofs one by one will not do, because there are infinitely many of them. It takes the method of the next section.

## 0.3 Models and truth {#sec-ba-models}

A theory is words on paper. What the words are about depends on how they are understood.

First choose which things are being spoken of; these are what “for every $x$” covers. Then give each word in the vocabulary a meaning. If all the axioms hold, the result is a **model** of the theory. The three axioms of the last section have many models:

- all the integers, where the operation is addition and $e$ is 0;
- the four turns of a square, where the operation is to do two of them in a row and $e$ is not turning;
- all the strings of letters written with a and b, where the operation is to join two strings end to end and $e$ is the empty string.

A sentence can be true in one model and false in another. An example is “the order does not affect the result”, that is, for every $x$ and $y$, $x \cdot y = y \cdot x$. It is true in the integers. It is false in the strings, because ab and ba are different.

**How are proof and truth related?** There are two basic theorems.

The first is easy: whatever can be proved is true in every model. The axioms are true in the model, and from true sentences the rules only ever give true sentences.

The second is not easy. Gödel published a proof of it in 1930: whatever is true in every model can be proved [@godel1930]. [theorem] This is called the **completeness theorem**. It says that nothing is missing from the rules of proof. A year later he published the incompleteness theorem as well, which says that something is always missing from the axioms. The two theorems have similar names and are about different things. A later section returns to this.

Together the two theorems give a very useful conclusion: a theory is consistent exactly when it has a model.

**A worked problem.** Is the sentence “the order does not affect the result” independent of the three axioms?

It is false in the model made of strings, so it cannot be proved. Otherwise it would have to be true in every model. Its negation is false in the model made of integers, so the negation cannot be proved either. The sentence is therefore independent. Two models have settled the question, and nobody has to go through infinitely many possible proofs. @sec-limits deals with the parallel axiom in the same way.

One more consequence will be needed. A proof has only finite length and can use only finitely many axioms. So if a theory has infinitely many axioms, and every finite selection of them has a model, then all of them together have a model too. This is called **compactness**. It has a strange consequence. Take all the true sentences about the natural numbers, and add a new name $c$ and infinitely many axioms: “$c$ is greater than 1”, “$c$ is greater than 2”, “$c$ is greater than 3”, and so on without end. Every finite selection of them can hold, because it is enough to choose $c$ large enough. So all of them together have a model too. In that model there is a number greater than 1, 2 and 3, and greater than every number that can be written out, and yet all the true sentences about the natural numbers still hold. First-order statements cannot say “there are only these numbers and no others”.

## 0.4 Definitions {#sec-ba-definitions}

To add a new word to a theory, and to lay down that its meaning is that of a certain statement written in old words, is to give a **definition**. For example, in a theory that has only “less than”, one can lay down that “$x \le y$” means “$x < y$ or $x = y$”.

Definitions have two properties. They look unremarkable, and they matter a great deal later.

- **A definition can be eliminated.** Every statement that uses the new word can be turned back into one that uses only old words, and its meaning does not change.
- **A definition adds no theorems.** Once it has been added, not one more statement written in old words can be proved than before. The reason is that any proof that uses the new word can be turned back into old words from beginning to end. [theorem] The new word here stands for a property or a relation. If it is a name or an operation, one must first prove that the thing described exists and that there is only one.

So a definition is an abbreviation. It does not change what can be proved. It only changes how long things are to write, how tiring they are to read, and how hard it is to find a proof.

When can one say that a word cannot be defined? Here automorphisms can be used. If a rearrangement is an automorphism, it preserves everything that the old words refer to, and so it also preserves every property that can be stated in old words. As soon as one automorphism can be found that replaces a thing that has a certain property by a thing that does not, this property cannot be defined in old words.

**A worked problem.** Take the integers, with “less than” as the whole vocabulary. Can one define “$y$ is the number right after $x$”? Can one define “$x$ is 0”?

The first can be defined: $x < y$, and there is no $z$ such that $x < z$ and $z < y$.

The second cannot. Replace every integer by the number that is greater by 1. The order of the numbers has not changed at all, so this is an automorphism. But it has replaced 0 by 1. Any property that can be stated with “less than” and that 0 has, 1 has too. So no statement picks out 0 alone.

The converse needs care. If all automorphisms preserve a property, it does not follow that the property can be defined. The natural numbers start from 0, and after each number there is a next one. Apart from the one that moves nothing, they have no automorphism. So every subset of the natural numbers is preserved by all the automorphisms. But there are far more subsets than statements that can be written. The statements can be put in a list, and @sec-li-diagonal will prove that the subsets of the natural numbers cannot. So most subsets have no definition. To get from “preserved” to “can be defined”, one has to consider all the models of the theory, and Appendix B has the exact statement.

## 0.5 Computation and numbering {#sec-ba-computing}

A **program** is a finite series of instructions that can be carried out without any judgment. It reads something in. Then either it stops after finitely many steps and gives an answer, or it runs forever. Computer science has many ways of defining “program”. They all mark out the same range, so there is no need to choose one of them here.

Everything that can be written down can be **numbered**. Arrange all strings of symbols by length, with the shorter ones first and those of equal length in the order of a dictionary. They then form one list, and each has a number of its own. A sentence is a string of symbols, a proof is a string of symbols, and so is a program. So a language that speaks of numbers can speak indirectly of sentences, proofs and programs. This step is very simple, and many of the later theorems start from it.

A set made up of such numbers can be related to programs in two different ways.

- It is **decidable** if there is a program that, for any number, always stops and answers correctly whether the number is in the set.
- It **can be listed** if there is a program that writes out the numbers in the set one by one. They may come in any order, and the writing may go on forever, but each of them appears sooner or later.

Whatever is decidable can be listed: it is enough to check the numbers one after another. The converse does not always hold.

An example is close at hand: the theorems of a theory. Assume that the axioms can be recognized mechanically. Go through all strings of symbols one by one and check whether each is a valid proof. If it is, write down the sentence it proves. So the theorems can be listed. Are they decidable? Take a sentence and ask. If it is a theorem, it is sure to appear if one waits long enough. If it is not, it never appears, but on what day can one be certain that it will not? Waiting alone gives no answer. Church and Turing proved that for some theories there is indeed no other way; see @sec-li-telling.

There is one exception. If such a theory is consistent, and if for every sentence it can prove either the sentence or its negation, then its theorems are decidable, because one of the two will appear sooner or later.

**A worked problem.** Prove that no program can decide for all programs whether they stop. [theorem]

Suppose there is such a program, and call it “the judge”. Given a program $p$ and an input $q$, it always stops, and it answers correctly whether $p$ stops after reading $q$. Use it to write a new program called “the contrarian”. The contrarian reads a program $p$ and first asks the judge: if $p$ reads the full text of $p$ itself, will it stop? If the judge says that it will, the contrarian runs forever. If the judge says that it will not, the contrarian stops at once.

Now let the contrarian read its own full text. Will it stop? If it does, the judge says that it does, and then it ought to run forever. If it does not, the judge says that it does not, and then it ought to stop at once. Neither answer can be right. So there is no judge. The programs that stop can be listed, though: let all programs run in turns, and whenever one stops, write it down. So what can be listed is not always decidable.

The method used in this proof is called a diagonal argument. @sec-li-diagonal will put it side by side with several other theorems.

## 0.6 Three theorems about systems themselves {#sec-ba-self}

Next come some theorems that are often misunderstood. They are all about the same class of systems, which is given by three conditions:

1. the system is consistent;
2. its axioms and rules can be checked by a program;
3. it can prove some basic facts about the addition and multiplication of natural numbers. The most widely used set of axioms of this kind is called Peano arithmetic: the basic rules for addition and multiplication, together with mathematical induction.

The third condition is important, because with addition and multiplication the numbering of the last section can be used inside the system. “String number $n$ is a proof, and what it proves is sentence number $m$” can be written as a statement about numbers. In this way the system is able to speak of its own proofs.

**The first theorem** (Gödel, 1931; Rosser, 1936). For a system that meets the three conditions there is always a sentence about the natural numbers that it can neither prove nor refute. [theorem]

**The second theorem** (Gödel, 1931). A system that meets the three conditions cannot prove “this system is consistent”. [theorem] This theorem and the next ask for slightly more in the third condition. The exact statements are in Appendix B.

**The third theorem** (Löb, 1955). If such a system can prove “if this system has proved A, then A holds”, then it can already prove A [@lob1955]. [theorem]

“If I have proved it, then it is true” sounds like something that every system should be able to say. Löb says that the system can say this only when A could be proved anyway. For an A that it cannot prove, it cannot even prove “if I had proved it, it would be true”. @sec-waysout will use this theorem.

**A worked problem.** Derive the second theorem from the third.

Let A be $0 = 1$. Suppose the system can prove that it is consistent, which means that it can prove “$0 = 1$ has no proof”. An “if … then …” whose first half does not hold is always true, so the system can also prove “if $0 = 1$ has a proof, then $0 = 1$”. By the third theorem, it can prove $0 = 1$. But it can also prove $0 \ne 1$, so it contradicts itself, which goes against the first condition. So it cannot prove that it is consistent.

These three theorems do **not** say any of the following.

- They do not say that some truths can never be known. A sentence that one system cannot prove can be proved by a stronger one.
- They do not say that all systems are like this. In the theory of the natural numbers that speaks only of addition and not of multiplication, every sentence can be decided. Presburger gave the method in 1929 [@presburger1929]. [theorem]
- They do not say that a stronger system leaves out more. A stronger system proves more, and still leaves something out.
- They say nothing about people, and nothing about a science. Those are not systems that meet the three conditions.

## 0.7 Length and growth {#sec-ba-growth}

The later chapters compare again and again how long things are and how long they take. As problems get larger and larger, how fast the length grows matters more than the length itself.

| $n$ | $n^2$ | $2^n$ | Tower of $n$ levels |
|---|---|---|---|
| 1 | 1 | 2 | 2 |
| 2 | 4 | 4 | 4 |
| 3 | 9 | 8 | 16 |
| 4 | 16 | 16 | 65,536 |
| 5 | 25 | 32 | a number with 19,729 digits |
| 20 | 400 | 1,048,576 | too long to write out |

Growth like a fixed power of $n$ is called **polynomial** growth, and the second column is an example. Growth that doubles with each further step of 1 is called **exponential** growth, and the third column is an example. The last column piles up powers of 2 level by level: each number is 2 to the power of the number before it. This is called a **tower of exponentials**. What can be done in polynomial time more or less remains possible as the problem gets larger. What needs exponential time is hopeless as soon as the problem is a little large.

The reverse of the exponential is the **logarithm**: the number of times 1 has to be doubled to reach $n$ is the logarithm of $n$ to the base 2. The logarithm of one million is about 20.

Another kind of length is the length of a description. The **shortest description** of a string of symbols is the shortest program that can print it. Write $K(x)$ for the length of the shortest description of $x$. If $y$ is already known, the program may look at $y$ at any time. The shortest length is then written $K(x \mid y)$, which is read “the shortest description of $x$ given $y$”.

**A worked problem.** Compare the shortest descriptions of three strings of symbols: one million 0s; the first million digits of π; the record of one million coin tosses.

The first is very short: “print one million 0s” is enough. The second looks disorderly and is in fact very short too, because it is enough to write a program that computes π. The third almost certainly cannot be shortened. There are $2^{1000000}$ possible records of length one million. Programs are written with 0 and 1 as well, and all the programs that are shorter than the record by at least 21 symbols together come to less than one millionth of the number of records. So for the great majority of records, there is hardly any other way than to copy them out.

Whether something looks regular and whether it has a short description are two different questions.

## 0.8 Arrows {#sec-ba-arrows}

In all the sections so far, things had to be opened up to see what is inside. Category theory has another way: it leaves a thing closed and looks only at the connections between it and other things.

A **category** has some **objects** and some **arrows**, and each arrow starts from one object and ends at one object. There are three requirements. Two arrows that follow one another can be joined into one. When three arrows are joined, it makes no difference which two are joined first. Each object has an arrow that “does nothing”, and joining it to another arrow leaves that arrow unchanged.

Two examples are enough.

- The objects are sets and the arrows are correspondences between sets. Joining means doing one first and then the other.
- The objects are numbers, and there is an arrow from $a$ to $b$ exactly when $a \le b$. Between two numbers there is at most one arrow. Joining means obtaining $a \le c$ from $a \le b$ and $b \le c$.

In the language of arrows, two objects are **isomorphic** if there is a pair of arrows between them in opposite directions, and a round trip from either side amounts to doing nothing.

There can also be correspondences from one category to another. A **functor** exchanges objects for objects and arrows for arrows, and keeps joined arrows joined: joining first and exchanging afterwards gives the same result as exchanging first and joining afterwards. An arrow that does nothing is exchanged for an arrow that does nothing. For example, assign to each set $A$ “all the lists written with elements of $A$”. If $A$ has the elements p and q, the lists include “pqq”, “q” and so on. Given a correspondence from $A$ to $B$, exchange each item of a list separately, and the result is a correspondence from the lists of $A$ to the lists of $B$. This is a functor.

Two functors can be compared in turn. Writing a list backwards is an operation that exists for every set. Exchanging each item first and then writing the list backwards gives the same result as writing it backwards first and then exchanging each item. An operation like this, which is the same for every object and does not depend on how things are exchanged, is called a **natural transformation**. Category theory was first set up precisely to make clear what the word “natural” means.

Three more concepts are used later.

**Universal property.** First state a requirement, and then say: every other thing that meets this requirement has exactly one arrow to it. This characterizes an object. An example is the smaller of $a$ and $b$. The requirement is to be no greater than $a$ and no greater than $b$. The smaller of the two meets it, and every number that meets it is no greater than the smaller of the two, which means that it has an arrow to it. This describes it completely with arrows alone. Sometimes the arrows go the other way, from the object to everything that meets the requirement.

**Adjunction.** An adjunction is two functors in opposite directions, such that a kind of question on one side can always be exchanged for a kind of question on the other. Rounding to an integer is the simplest example. Write $\lfloor x \rfloor$ for $x$ rounded down to an integer. For every integer $n$,
$$
n \le x \quad\text{exactly when}\quad n \le \lfloor x \rfloor .
$$
The question on the left is asked among the real numbers and the question on the right among the integers, and the answer is always the same. An integer can be seen as a real number, and a real number can be rounded to an integer. These two directions form an adjoint pair.

**Yoneda lemma.** What is used later is one of its consequences: an object can be determined by all the arrows it receives, and at most the name can differ. [theorem] “All the arrows” includes how they are joined to other arrows. It is not enough to know how many arrows there are.

**A worked problem.** In the category of “numbers and ≤”, prove the consequence of the Yoneda lemma: if for every $x$, $x \le a$ holds exactly when $x \le b$ does, then $a = b$.

Take $x = a$. Since $a \le a$ holds, $a \le b$. Then take $x = b$. Since $b \le b$ holds, $b \le a$. Together these give $a = b$.

The general proof takes the same road: it tries the object itself, using the arrow that “does nothing”. The full derivation is in [Appendix F](@@ROOT@@en/appendix/f-proofs.html).

## 0.9 Random processes {#sec-ba-chance}

The last section is about a very simple kind of random process. There are several states, and at each step there are certain chances of changing from one state to another. The chances depend only on the present state, and where one has been before makes no difference. For example, let the weather be either sunny or rainy. If today is sunny, there is a 1% chance that tomorrow turns rainy. If today is rainy, there is a 4% chance that tomorrow turns sunny.

**A worked problem.** In the long run, what share of the days is sunny?

Let the share of sunny days be $s$ and the share of rainy days $1 - s$. Once things have settled down in the long run, there should be as many changes from sunny to rainy each day as from rainy to sunny. Otherwise the shares would still be changing. So
$$
s \times 0.01 = (1 - s) \times 0.04 ,
$$
which gives $s = 0.8$. Eight days in ten are sunny.

Two things have to be kept apart here. The share of eight in ten is settled by the ratio of the two chances. If both chances are reduced to one tenth at the same time, the share is still eight in ten. What changes is how long one has to wait. With a chance of 1% a day, a change takes 100 days on average. After the reduction it takes 1,000 days on average. **Where things settle in the long run and how long one has to wait are two separate questions.** @sec-lockin will use this distinction.

Another distinction is about “together”. Suppose the chance that a thing fails is $q$. If $n$ such things fail separately and have nothing to do with one another, the chance that all of them fail is $q^n$. With $q = 0.1$, the chance that three things all fail is one in a thousand. But if they are connected to the same power supply, they all fail as soon as the power is cut, and then connecting a few more is of no use. Before calculating chances, one must first ask whether the things have anything to do with one another. The conclusion returns to this.
