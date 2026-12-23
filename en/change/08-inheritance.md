---
status: done
synopsis: What can be done in segments, mended after a mistake, and built upon is easier to hand down.
---
# Passing On: Which Structures Survive {#sec-inheritance}

The economist Simon told a story of two watchmakers [@simon1962].

Both make the same fine watch, of about a thousand parts. Both are skilled, and their telephones never stop ringing. Each time one of them puts the work down to answer, whatever is not yet finished falls apart and has to be started again.

The first man puts all thousand parts together in one go. The second first makes a small unit of ten parts and sets it aside, where it no longer falls apart. Ten small units make a large one, and ten large units make a watch.

The first man grows poorer and finally closes his shop. The second does good business.

```{figure}
//| figure: watchmakers
//| label: fig-watchmakers
//| fig-cap: "The average number of steps needed to finish a watch of a thousand parts. When interruptions are very rare, building units first costs a little more. When they are slightly more common, the difference reaches a factor of a thousand. Each step on the vertical axis is a factor of 10. The numbers are computed; the method is in Appendix C."
```

@fig-watchmakers works out how many steps each method takes. If every part that is put in has a 1% chance of an interruption, doing it all in one go takes more than 2.3 million steps on average, and building units first takes only 1,174, nearly two thousand times fewer. [model] The skill is the same and the parts are the same. The only difference is whether finished work survives an interruption. Simon himself gave a rough estimate of four thousand times. A careful calculation from the assumptions he states gives about half of that, and the conclusion does not change.

Segments also have a price. Building units first means more than a hundred extra steps. If hardly anyone interrupts, for example once in five thousand parts on average, doing it all in one go is faster. The benefit of segments comes from the interruptions.

Knowledge is interrupted all the time too. People leave, change their field and die. Schools break up and libraries close. A structure that is to be handed down has to withstand interruption. The last chapter was about how new structures appear. This one asks which of them survive afterwards.

## Working in segments {#sec-in-segments}

The second watchmaker’s method has two conditions. One is the associativity of @sec-structure: the order in which the segments are put together does not affect the result. The other is that a finished segment stands by itself and does not fall apart when it is put down. The first man’s parts meet the first condition too. He loses because they do not meet the second.

In this chapter a structure **works in segments** if each segment, once done, stands by itself, and whoever uses it needs only its result, not how it was reached. Such a structure has at least three advantages.

**It can be shared among people.** One person proves a lemma and another uses it. The two need not meet, or even live in the same century. A mathematician today who cites Euclid’s proof that there are infinitely many primes does not first have to learn all of his geometry.

**It fits into a limited memory.** As @sec-tools says, people can hold only about four groups of things in mind at once. The result of each segment becomes one group, and the steps inside it can be put aside.

**It can be handed on in part.** If half of a field is lost and the other half stands by itself, later people can go on from there. If every part depends on all the others, losing one piece loses everything.

The structures we know that have lasted long are mostly of this kind. Written arithmetic goes digit by digit. The propositions of geometry are set out one after another. Chemical reactions are written as equations, step by step. Programs are divided into functions. [judgment]

## Objects that cannot be split: quantum entanglement {#sec-in-entanglement}

One counterexample is often raised: quantum mechanics.

Take the ordinary case first. Put two coins in two boxes. Whoever knows which side is up in each box knows everything about the whole. The whole is settled by its parts.

Two particles can be in a state called “entangled”, and then things are different. There are two different states of the whole in which either particle, taken alone, looks exactly the same: the measurements come out half and half, with no pattern. But when the results of the two particles are compared, for one kind of measurement, the two sides always agree in the first state and always disagree in the second [@sepentangle]. [theorem] The two wholes really are different, and the difference is in neither of the parts. In 1935 the physicist Schrödinger said something to this effect: complete knowledge of the whole does not have to include complete knowledge of each part.

One part of the world cannot be taken apart, and yet the theory that describes it has survived. Does this show that segments do not matter?

Two things have to be kept apart. What cannot be split is the **object** that the theory describes: the state of the whole cannot be put together from the states of the parts. What can be split is the **notation**. There are fixed rules for joining two systems into one, and when three systems are joined it does not matter which two come first, which is associativity again. People who design quantum circuits break large circuits into small parts every day and draw them that way.

So this example speaks against “the world can always be taken apart”. It does not speak against “the notation should work in segments”. [judgment]

It also shows something else. A theory survives first of all because it agrees with experiment. How convenient it is to write comes second. This chapter is about which structures are easier to hand down among those that fit the facts.

## Repair {#sec-in-repair}

No structure is right from the start. Those that survive can usually be mended one part at a time.

The periodic table is an example. As @sec-structure tells, elements were first told apart by atomic weight, and later by the charge of the nucleus. This changed “what counts as the same”, which among the three things of this book is as basic as a change can be. But most of the table did not move: elements in the same column have similar properties, and that rule still held. What changed was the basis of the classification, and the chemical knowledge gathered over decades could be used as before.

The dangerous case is a wrong rule that has been added and cannot be taken out. Once many other things depend on a rule, changing it means changing everything that depends on it. Some of the standstills in @sec-lockin came about in this way: the rule was no longer good, and too much depended on it.

There is an ideal account of science in which theory gives way as soon as an experiment disagrees. What happens is less tidy. Researchers who looked at more than seven thousand retracted papers in biomedicine found that they had been cited more than thirteen thousand times after they were retracted, and that only about 5% of those citations mentioned the retraction [@hsiao2021]. [record] Mistakes do not go away by themselves. Someone has to look for them, and those who come later have to be told. [Chapter 25](https://changkun.de/consensus-theories/en/organization/25-revisable.html) of *Consensus* discusses how to leave room for later changes.

## Foundations that are hard to replace {#sec-in-foundations}

And yet some structures are almost never taken apart, and do very well.

Between an operating system and its programs there is a layer of agreement that says which requests a program may make. The developers of Linux have a rule, written in the official documentation: if an old program stops working on a new version, the system has to be changed, and users must not be told to change their programs. The documentation also says that most of these interfaces are expected never to change [@linuxregressions; @linuxabi]. Very few are really removed, and only when almost nobody uses them any more. The HTML of web pages is similar. The organization that maintains the standard says that it is very hard to remove a feature from the web, because no browser maker wants to break existing pages [@whatwgfaq].

By the last section they cannot get rid of their mistakes and ought to be in danger. Why have they not declined?

Because new things can grow beside them and on top of them. Many systems store time in a 32-bit integer, which runs out in 2038. Linux kept the old requests and added a new set: old programs run as before, and new programs use the new ones [@corbet2019]. The old layer has become a foundation. Nobody looks at it every day any more, so it does not have to be changed every day. Old and new exist side by side: the old stays as it is, and the new is added next to it.

So there are two ways to survive:

:::: {.table #tbl-two-survivals title="Two ways to survive"}
| | What it relies on | Its price | Examples |
|---|---|---|---|
| Easy to take apart | The faulty part can be replaced alone | Users have to change with it | Scientific theories, the classification of the elements |
| Easy to build on | The old part stays and new things grow on it | The old faults remain | System calls, HTML |
::::

A structure that can do neither, that cannot be changed and has nothing new growing on it, is the most likely to become an obstacle. [judgment]

## The structure goes, its parts remain {#sec-in-parts}

A still more common case is that a structure is given up as a whole and some of its parts remain.

In 1824 the French engineer Carnot studied how efficient a steam engine can be. He believed in the caloric theory of his time, in which heat is a fluid that is neither made nor destroyed. It flows from hot to cold and drives the engine, as water drives a mill when it runs downhill. The caloric theory was later given up: heat is not a fluid, and it is not conserved. But Carnot’s conclusion stayed. An engine that works between two temperatures has an upper limit of efficiency, which depends only on the two temperatures and not on the material or the design. In 1850 Clausius reworked it. He dropped the assumption that caloric is conserved and kept Carnot’s conclusion, and it became the source of the second law of thermodynamics [@carnot1824; @clausius1850]. [record]

The phlogiston theory is gone. The gas that Priestley made while he believed in it is still here, and today it is called oxygen.

This gives a concrete answer to why knowledge can accumulate. What accumulates is not whole structures, which often have to be replaced. It is the parts that can be taken out of an old structure and used further in a new one, which @sec-waysout calls building blocks. And whether a part can be taken out depends on whether the original structure worked in segments. [judgment]

## Counterexamples {#sec-in-counterexamples}

The examples so far share a fault. We see the structures that survived, and few people know of those that disappeared. Those who study companies have long warned that lessons drawn only from the companies still alive are wrong: a risky practice can look beneficial among the survivors even when it has no benefit at all [@denrell2003].

So one has to look for cases that do not fit. There are three kinds.

**It works in segments, or is easier to use, and did not survive.** In 1977 the International Organization for Standardization began to design a set of rules for communication between computers, called OSI. It divides communication into seven layers, and each layer can be given to different people. The division was very thorough, and many governments supported it. By the mid-1990s it had lost to another set of rules, TCP/IP, which is today’s internet [@russell2013]. TCP/IP has layers too, only less strict ones, so the example shows only that segments alone are not enough. During the French Revolution the government introduced decimal time, with ten hours in a day and a hundred minutes in an hour. It is easier to calculate with than time in sixties, and its compulsory use ended after little more than a year. The decimal length and weight introduced by the same government, the meter and the gram, later spread over the world [@decimaltime]. [record]

**The content survived, the notation disappeared.** In 1879 Frege invented a two-dimensional notation for logic, the *Begriffsschrift*. It draws sentences as branching lines and has a rule for every step of inference, and modern logic starts from it. According to a scholar who has studied it, no author other than Frege himself is known to have used it in published work. Frege complained that he was caught in a circle: people would learn it only once they saw its use, and he could show its use only once they had learned it. Peano and Russell later rewrote its content in another notation, written in a line, which has come down to us [@schlimm2018]. [record] Translation, in the sense of @sec-cost, saved the content here.

**It has no rule, and it survived.** English has a set of irregular verbs whose past tenses can only be memorized one by one. Researchers followed 177 of them. After more than a thousand years, 79 had become regular and 98 were still irregular. Those that remained were precisely the most common ones: a verb used a hundred times less often becomes regular ten times faster [@lieberman2007]. [record] What is used every day can be remembered without a rule.

These examples show that working in segments does not guarantee survival, and neither does being easy to use. Whether a structure that does not work in segments can survive for long is another question, for which this chapter has found no reliable example. How many people use a thing, and whether anyone starts, matters a great deal: @sec-lockin described such a threshold. The irregular verbs suggest when rules and segments help: when something is not used every day and has to reach the next generation through books and schools. Most knowledge is like that.

All that this chapter can state, then, is a tendency: other things being about equal, a structure that works in segments is easier to hand down. How strong the tendency is, no data say. [judgment]

## What Bourbaki left behind {#sec-in-bourbaki}

Seen in this way, the result for Bourbaki is rather neat.

Some things stayed. One is the sign ∅ for the empty set, which Weil recalled taking from the Norwegian alphabet. Another is the set of words “injective”, “surjective” and “bijective”, which they fixed and which English-speaking mathematicians took up within a few years [@millerWords; @millerSets]. A third is the clear and uniform way of writing that starts from axioms [@corry1992].

Their formal definition of “structure” did not stay. As @sec-structure says, the later volumes of the *Elements of Mathematics* themselves seldom use it, and other mathematicians use it even less.

Their logical foundation did not stay either. It defines “there exists” by means of a special sign, which is very economical and very long to write out. The logician Mathias calculated that if all abbreviations are expanded, the definition of the number 1 has more than 4.5 trillion symbols [@mathias2002]. Nobody writes it that way, and Bourbaki itself used only the abbreviations. What the number shows is that this part cannot be used as it stands. [record]

What stayed is precisely what others could take away by itself. Using the word “bijective” does not require accepting their view of mathematics. The formal definition is of use only to someone who has accepted the whole framework. [judgment]

One could perhaps say that Bourbaki stalled as a unified structure and was very successful as a collection of parts. Some of the words and signs are still used in mathematics textbooks today.

## Limits of this chapter {#sec-in-limits}

This is the chapter with the weakest claims in the book. It relies mainly on chosen examples, and there is no way to know how many structures have disappeared or what they looked like. There is also no exact measure of “working in segments”: different people may judge the same structure differently. Nor are finer segments always better. A simulation of how to split a system into modules found that with too fine a split the parts disturb one another and improvement comes to a halt [@ethiraj2004]. The story of the watchmakers assumes that the division into units has been settled. It does not tell us how to find a suitable one.

A serious test could choose a field and list all the new concepts proposed in some period. First judge, without knowing the outcome, whether each works in segments. Then see which ones remain after several decades. This can be done. This book has not done it.

## Side topic: How much to constrain {#sec-in-constraints}

The more rules, the less one can do. This is true for one person. For a group of people it does not have to be.

The Chinese quatrain with five characters to a line fixes twenty characters, the rhyme and the pattern of tones. It looks restricted on every side, and yet for more than a thousand years countless people have written different poems in it. The rules fix the form. Writers do not have to invent a new form each time, readers know what to attend to, and the remaining effort goes into the content.

On the internet there is a fictional project written by many people, the SCP Foundation. It requires each piece to be written as a sober file: a number, a class, the containment procedures, and then the description. The content can be anything strange. With the form fixed and the content open, many people who do not know one another can write stories that fit together [@scpwiki].

The two examples are arranged in the same way: they fix the **interface** and leave the content open. An interface is the place where parts meet. When it is fixed, the parts can be made separately and still be put together afterwards. There should also be few interfaces. With too many details fixed there is no room to create anything. With nothing fixed, the pieces do not join. [judgment]

This is another way to look at whether a structure can be handed down. It matters less whether there are many rules or few. What matters is whether the rules are at the places where the parts meet.
