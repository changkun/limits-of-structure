---
status: done
synopsis: A group whose subject was structure saw a better one. Why did they not change?
---
# Preface: Bourbaki and Category Theory {#sec-preface}

In October 1956 a group of mathematicians met for a week in the small French town of Amboise. Since the 1930s they had shared a pen name, Nicolas Bourbaki, and a plan to write the foundations of mathematics again from the beginning, in a series called the *Elements of Mathematics*.

The group had a newsletter that only its members read, *La Tribu*. The editor of that issue wrote, half in jest, that a “functor virus” had broken out at the meeting, and violently [@corry1992].

Functors are a concept of category theory: roughly, a way to exchange the things and connections of one field, all together, for those of another. Category theory was then a mathematical language a little more than ten years old. It does not look at what is inside an object, only at how objects are connected. Several members liked it more and more.

Bourbaki had a language of its own, called “structure”. In its view mathematics studies structures of many kinds, and a structure can be defined rigorously with sets. The chapter that gives the definition had been approved for printing that summer.

In the same summer the minutes also recorded that categories and functors were “very important” and needed a chapter of their own [@kromer2006].

@fig-timeline lists what came before and after. The chapter on “structure” came out the next year. It does not mention categories. The chapter on categories was discussed, promised and drafted in later years, and never published. In 1960 Grothendieck, who used categories heavily in his own research, left Bourbaki. His letter speaks only of a personal quarrel and his own temper. The historian Krömer lists Bourbaki’s refusal of categories as one of the reasons [@kromer2006]. In 1980 Bourbaki published a volume on homological algebra, the field in which category theory had first proved useful. It still does not use the language of categories. [record]

```{figure}
//| figure: timeline
//| label: fig-timeline
//| fig-cap: "Category theory took about thirty years to go from its first paper to a standard textbook. In the same period Bourbaki’s congresses discussed it many times, and the published books never adopted it. Dates from the papers of Corry and Krömer and from catalog records."
```

What is strange about this? Bourbaki did understand. Eilenberg, one of the two founders of category theory, was a member. Nor did the group make light of it: “very important” were its own words. And it did not lack ability. Few people at the time had put as much work into “structure” as they had.

A group whose subject was structure saw a better one. Why did they not change?

## The question of this book {#sec-pre-question}

Made larger, this is the question of the book.

Every field has a structure of its own: which things it talks about, which methods it allows, and what counts as the same. Without a structure nothing can be seen clearly. With one, what cannot be seen is settled as well. The longer people stay in a structure, the more books they write in it and the more people they train, the harder it is to leave.

If this were the whole story, knowledge should have stopped long ago. Each field would reach the end of its own structure and be trapped there.

Taken as a whole, this has not happened. Over several hundred years people have changed structures many times. So the question is: **every structure limits what people can see and do, so why has human knowledge not locked itself in?**

## Three things {#sec-pre-three}

The word “structure” is used so much that its meaning has blurred. This book gives it one fixed use. A structure is settled by three things:

1. which objects there are;
2. which operations on them are allowed;
3. what counts as the same.

Decimal notation is a structure: the objects are strings of digits, the operations are the written methods of arithmetic, and two strings are the same number if they agree once the leading zeros are removed. Plane geometry is a structure, and so is a programming interface. A field of study can be seen in this way too, except that nobody has ever written its three things down in full.

Bourbaki has its own definition of “structure”, which is narrower than this one. Where the book speaks of that definition, it puts the word in quotation marks.

## Four kinds of claim {#sec-pre-claims}

On a question this large it is easy to write in such a way that nothing could prove one wrong. To avoid this, the main claims of the book are marked with the kind of support they have.

- [theorem] There is a proof. It holds only for systems written with complete precision, and cannot be carried over directly to a field of study.
- [model] It follows from assumptions that are stated. The assumptions need not match reality.
- [record] There are historical sources or data. The sources may be incomplete, and how to read them is often disputed.
- [judgment] The author’s own view.

For example, Gödel’s theorem is a theorem, and it is about formal systems. “Physics has stalled because of Gödel’s theorem” is a judgment, and in this book’s view it does not hold.

Four kinds of facts would overturn the book’s answer. The conclusion goes through them one by one.

## What the chapters cover {#sec-pre-map}

The first part compares structures. @sec-structure explains how three things settle a structure. @sec-equivalence asks when two structures are the same one. @sec-cost asks whether, if they are the same, it still matters which is used. It does, because the effort can differ enormously, and what decides this is the cost of translating from one to the other.

The second part looks for the causes of a standstill. @sec-limits separates three reasons why a result does not come: it cannot be proved, it cannot be defined, or it is hard to find. It also proves that there are only three cases of adding axioms or words to a theory, and that each case deals mainly with one of the three reasons. This chapter is the hinge of the whole book, and several later chapters come back to it. @sec-tools shows that whether people can see a new structure also depends on their memory and the tools at hand. @sec-lockin asks why people who have seen it still do not change.

The third part is about how a standstill ends and what is left afterwards. @sec-waysout describes four ways, and @sec-inheritance asks which structures can be handed down from one generation to the next. It also explains when it is reliable to divide a piece of work into segments, and how many people a piece of knowledge must be passed on to each time if it is not to be lost after many generations. The conclusion returns to the opening question, and puts the same question to artificial intelligence.

The story of Bourbaki and category theory runs through the whole book, and each chapter uses a part of it.

Reading this book takes about a first year of university mathematics. No logic or category theory has to be studied beforehand. All the groundwork that is needed is explained from the beginning in @sec-basics, and each section there has one small problem that is worked out in full. Readers who have studied these things can skip that chapter. Readers who have not can read it first, or look things up when they are needed.

Each chapter ends with sections marked “Side topic”. They go deeper, and skipping them does not affect what follows. The exact conditions of the theorems are in [Appendix B](@@ROOT@@en/appendix/b-theorems.html), and the derivations of a few key results are written out in [Appendix F](@@ROOT@@en/appendix/f-proofs.html).
