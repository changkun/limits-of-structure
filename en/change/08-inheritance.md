---
status: done
synopsis: What can be done in segments, mended after a mistake, and built upon is easier to hand down. When segments are reliable, and how many people must learn something for it to last, can both be calculated.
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

## When working in segments is reliable {#sec-in-cycles}

There is one more problem hidden in segments. If each segment by itself is free of mistakes, and neighboring segments agree, is the whole then sure to be free of mistakes?

First, what “agree” means. When two rules are compared in everyday life, people mostly look only at whether they conflict, that is, whether both can be followed at once. That is not enough. Three people, A, B and C, are on a roster, and each works the day shift or the night shift. The first rule says that B works days. The second says that if B works days, C works days too. The third says that C works nights. Any two of the rules can be followed together, and all three cannot.

The reason is that the first rule allows B only the day shift, while under the second alone B can work any shift. The two rules leave B different amounts of room. So “agree” has to be said more strictly: **about what they share, two segments allow exactly the same possibilities, not one more and not one less.**

In this strict sense, two segments that agree can always be joined into one whole.

With three segments this is still not certain. A, B and C are on a roster again. This time the first rule says that A and B may not work the same shift, the second that B and C may not, and the third that C and A may not. Each rule allows each person the day shift and also the night shift, so the rules agree in pairs. Yet all three together cannot be followed. If A works days, B works nights, then C works days, and C and A are on the same shift.

```{figure}
//| figure: disagree
//| label: fig-disagree
//| fig-cap: "Each line is a rule: its two ends must have different values. Click a circle to change its value. When the lines form a chain, all of them can always be satisfied. When three circles form a ring, there is always one line that is not."
```

The trouble comes from the “ring”. Without the third rule the three people form a chain, and then one can start at one end and settle one person after another, which always succeeds. The exact conclusion is this. **When what the segments share does not form a cycle, agreement in pairs guarantees agreement as a whole. When it forms a cycle, examples can always be made that agree in pairs and do not agree as a whole.** [theorem] The exact meaning of “cycle” here, and the proof of the first half, are in [Appendix F](@@ROOT@@en/appendix/f-proofs.html). People who study databases proved it in 1983 [@beeri1983], and the same kind of result in probability is twenty years older [@vorobev1962]. The conditions on the two sides are written differently, and only later was it proved that they are the same [@atserias2023].

So “works in segments” can be said more exactly. That each segment stands by itself is only the first step. It also matters how the segments are connected. If they form a chain or a tree, it is enough to check the shared parts place by place. If they form a cycle, this check is not enough, and the segments on the cycle have to be checked once more together. [judgment]

When they form a chain, there is also a cheap remedy. Take the first three rules above. Let the first tell the second that “B can only work days”. The second then tightens to “C can only work days”. This is passed to the third, and the contradiction shows at once. Pass the restrictions along the chain from one end to the other and then back again, and the check is complete [@maier1983]. [theorem] When they form a cycle, passing restrictions on in this way may find nothing: in the three rules that forbid sharing a shift, none has a restriction to pass on.

Suppose a book has three chapters, and every two of them share some statements. Then they form a cycle. Reading it chapter by chapter, and then comparing the chapters two by two, may still miss a contradiction of the whole. Several fields that cite one another’s conclusions as their grounds form a different kind of cycle. Every citation has a source, and after going all the way round, it may be that nobody has really proved anything. The theorem above does not cover this kind, but it too has to be checked by going round the whole cycle.

## Objects that cannot be split: quantum entanglement {#sec-in-entanglement}

One counterexample is often raised: quantum mechanics.

Take the ordinary case first. Put two coins in two boxes. Whoever knows which side is up in each box knows everything about the whole. The whole is settled by its parts.

Two particles can be in a state called “entangled”, and then things are different. There are two different states of the whole in which either particle, taken alone, looks exactly the same: the measurements come out half and half, with no pattern. But when the results of the two particles are compared, for one kind of measurement, the two sides always agree in the first state and always disagree in the second [@sepentangle]. [theorem] The two wholes really are different, and the difference is in neither of the parts. In 1935 the physicist Schrödinger said something to this effect: complete knowledge of the whole does not have to include complete knowledge of each part.

One part of the world cannot be taken apart, and yet the theory that describes it has survived. Does this show that segments do not matter?

Two things have to be kept apart. What cannot be split is the **object** that the theory describes: the state of the whole cannot be put together from the states of the parts. What can be split is the **notation**. There are fixed rules for joining two systems into one, and when three systems are joined it does not matter which two come first, which is associativity again. People who design quantum circuits break large circuits into small parts every day and draw them that way.

So this example speaks against “the world can always be taken apart”. It does not speak against “the notation should work in segments”. [judgment]

Entanglement is connected with the rosters of the last section in a deeper way. For two entangled particles, however far apart, one of several measurements can be chosen on each side. Write the results for each pairing of choices as a table. These tables agree in pairs: about the part they share, they say the same. But when the measurements are chosen suitably, there is no overall table that gives the results of all measurements at once and has every small table as a part. In 2011 Abramsky and Brandenburger pointed out that many of the strange phenomena of quantum mechanics can be described in this way: everything is consistent locally, and there is no whole [@abramsky2011]. [theorem]

This does not violate the theorem of the last section, because the tables form a cycle. Let the choice on the left be between two measurements A and A′, and on the right between B and B′, each with the result 0 or 1. The four pairings, end to end, make exactly one ring: A joins B, B joins A′, A′ joins B′, and B′ joins A again.

Suppose the result of every measurement were settled beforehand. Then of the following four things at most three could hold at once: A equals B, A′ equals B, A equals B′, A′ differs from B′. If the first three hold, it follows that A′ equals B′. So the chances of the four things add up to no more than 3. Quantum mechanics has an arrangement in which they add up to 3.25 [@abramsky2011]. [theorem] So no overall table can contain them all.

If there is only one measurement on the right, the tables do not form a cycle, and an overall table must exist. The triangle of the rosters, on the other hand, does not occur here: if any two of three measurements can be made exactly at the same time, all three can.

The example of quantum mechanics also shows something else. A theory survives first of all because it agrees with experiment. How convenient it is to write comes second. This chapter is about which structures are easier to hand down among those that fit the facts.

## Repair {#sec-in-repair}

No structure is right from the start. Those that survive can usually be mended one part at a time.

The periodic table is an example. As @sec-structure tells, elements were first told apart by atomic weight, and later by the charge of the nucleus. This changed “what counts as the same”, which among the three things of this book is as basic as a change can be. But most of the table did not move: elements in the same column have similar properties, and that rule still held. What changed was the basis of the classification, and the chemical knowledge gathered over decades could be used as before.

The dangerous case is a wrong rule that has been added and cannot be taken out. Once many other things depend on a rule, changing it means changing everything that depends on it. Some of the standstills in @sec-lockin came about in this way: the rule was no longer good, and too much depended on it.

There is an ideal account of science in which theory gives way as soon as an experiment disagrees. What happens is less tidy. Researchers who looked at more than seven thousand retracted papers in biomedicine found that they had been cited more than thirteen thousand times after they were retracted, and that only about 5% of those citations mentioned the retraction [@hsiao2021]. [record] Mistakes do not go away by themselves. Someone has to look for them, and those who come later have to be told. [Chapter 25](https://changkun.de/consensus-theories/en/organization/25-revisable.html) of *Consensus* discusses how to leave room for later changes.

## What can be known before adding a rule {#sec-in-interface}

It is easy to add a rule and hard to remove one. Can its consequences be seen before it is added?

There are three things to worry about: whether a contradiction appears now, whether the road ahead becomes narrower, and whether the rule will conflict with rules elsewhere in the future. For theories written with complete precision all three have clear answers. Call the original theory $T$ and the rule to be added $\varphi$.

:::: {.table #tbl-three-questions title="Three questions before adding a rule"}
| The worry | Said exactly | Can it be known in advance? |
|---|---|---|
| A contradiction appears now | $T$ proves “not $\varphi$” | There is no general method. Often a weaker statement can be proved: if $T$ has no contradiction, it still has none with $\varphi$ added |
| The road ahead becomes narrower | $T$ could not prove $\varphi$ before, and once it is added, every situation that does not fit $\varphi$ is ruled out | There is no general method. But when only definitions are added, it never happens |
| A conflict with something elsewhere in the future | Another theory proves a sentence, and this one proves its negation | It cannot be known in advance which sentence it is. But this sentence is sure to use only words that both sides share |
::::

There is no general method for the first two rows, for the reason given in @sec-limits: if there were, one could decide of any sentence whether it can be proved.

The third row brings useful news. If two theories are each free of contradiction and contradict each other when put together, the conflict can always be brought down to one sentence, which one side proves and the other refutes, and this sentence contains only words that both sides use. [theorem] Craig and Robinson proved this in the 1950s [@craig1957; @robinson1956]. So to look for conflicts one need not go through everything on both sides. It is enough to look at the places where they meet. The fewer words they share, the fewer places there are where something can go wrong.

But the number of such places cannot be brought down to zero. Even if two theories share not a single word, “equals” is always common to both, and with it one can say how many things there are. If one theory says that there are at least three things and the other that there are at most two, they still conflict.

Two pieces of practical advice follow. [judgment] First, there is no general method for seeing the consequences in advance, so rules should be thought through and should also be easy to withdraw. Second, the words that the parts share should be as few and as simple as possible. If the two sides do conflict later, the conflict can always be traced to those few words, where it is easy to find and easy to wall off.

This conclusion holds only for two theories, and with three it is not enough. Let one say “A”, another “if A then B”, and the third “not B”. No two of them contradict each other, and all three together do. So when several theories are put together, it is not enough to check that no two of them conflict. One also has to compare, place by place, what each of them says about the shared words. And the rules of a field are seldom written this precisely, so there the conclusion can serve only as an analogy.

## Foundations that are hard to replace {#sec-in-foundations}

And yet some structures are almost never taken apart, and do very well.

Between an operating system and its programs there is a layer of agreement that says which requests a program may make. The developers of Linux have a rule, written in the official documentation: if an old program stops working on a new version, the system has to be changed, and users must not be told to change their programs. The documentation also says that most of these interfaces are expected never to change [@linuxregressions; @linuxabi]. Very few are really removed, and only when almost nobody uses them any more. The HTML of web pages is similar. The organization that maintains the standard says that it is very hard to remove a feature from the web, because no browser maker wants to break existing pages [@whatwgfaq].

By what @sec-in-repair says, they cannot get rid of their mistakes and ought to be in danger. Why have they not declined?

Because new things can grow beside them and on top of them. Many systems store time in a 32-bit integer, which runs out in 2038. Linux kept the old requests and added a new set: old programs run as before, and new programs use the new ones [@corbet2019]. The old layer has become a foundation. Nobody looks at it every day any more, so it does not have to be changed every day. Old and new exist side by side: the old stays as it is, and the new is added next to it.

So there are two ways to survive:

:::: {.table #tbl-two-survivals title="Two ways to survive"}
| | What it relies on | Its price | Examples |
|---|---|---|---|
| Easy to take apart | The faulty part can be replaced alone | Users have to change with it | Scientific theories, the classification of the elements |
| Easy to build on | The old part stays and new things grow on it | The old faults remain | The agreements between an operating system and its programs; HTML |
::::

A structure that can do neither, that cannot be changed and has nothing new growing on it, is the most likely to become an obstacle. [judgment]

## Structures that were never replaced {#sec-in-necessary}

In the 4th century BC Aristotle set out the rules of inference. “All humans are mortal, Socrates is human, so Socrates is mortal”: inferences of this kind still hold today. In 1787, in the preface to the second edition of the *Critique of Pure Reason*, Kant wrote that since Aristotle logic had not taken a step back and had not been able to take a step forward either, and that it seemed to be finished [@kant1787].

Was it really finished? Ninety-two years later Frege wrote it almost anew. Aristotle’s rules cannot handle sentences with two objects, such as “everyone has a father, so …”. In 1879 Frege added “for every” and “there is”, which can be placed inside one another layer by layer, and this greatly increased what can be expressed [@sepfrege]. The old rules became a small part of the new logic.

In one place the reading changed. Take “all A are B” when there are no A at all. Does this count as true or as false? The traditional reading counts it as false, the modern one as true [@sepsquare]. [record] Neither reading contradicts itself, but the difference is visible. There are 24 traditionally valid syllogisms. On the modern reading 15 of them hold as before, and the other 9 need one more premise, which says that things of the kind do exist. [theorem]

So logic has kept growing, and it has had local corrections too. Only its trunk has not been replaced. When a structure stays the same for a long time, there can be two very different reasons.

**The first: it is necessary.** Whoever tries something else either gets the same thing or loses a property they want. This can be a theorem. In 1969 Lindström proved the following. Suppose a logic is required to express at least what first-order logic can, and also to keep two properties, one of which is the compactness of @sec-ba-models. Then it can express only what first-order logic can [@lindstrom1969]. [theorem] Any stronger logic has to give up one of the two. The concept of “computable” is in a similar position. Church, Turing and many others after them defined it from completely different starting points, and it has been proved that these definitions mark out exactly the same range [@sepchurchturing]. [theorem] Whether this range is exactly what people have in mind by “computable” is another question, and that has not been proved.

**The second: it is merely too expensive to replace.** There are alternatives, but too many things depend on it. The philosopher Quine compared the whole of knowledge to a fabric that touches experience only at its edges, with logic and mathematics near the center. When a fact does not fit, a change can in principle be made anywhere, and logic is no exception. But people always want to disturb as little as possible, so they do not usually change the part in the center [@quine1951].

From outside the two reasons look exactly alike: in both cases nothing changes for a long time. How can they be told apart? Ask whether anyone has seriously built something else, and what became of it. [judgment]

- If everything that was built turned out equal to the original, like the various definitions of “computable”, then it is probably necessary.
- If what was built is different and also works, and people just do not change to it, then changing is too expensive. Intuitionistic logic does not grant that “a sentence is either true or false” can always be used. It has a mathematics of its own, and it has long been used in programs that check proofs. So of the logic in everyday use, at least this one rule cannot be called necessary.
- If nobody has seriously built anything else, it is not known yet.

To say that a structure “was never replaced, so it is right” skips this question. To say that it “was never replaced, so it is locked in” skips it too.

## The structure goes, its parts remain {#sec-in-parts}

A still more common case is that a structure is given up as a whole and some of its parts remain.

In 1824 the French engineer Carnot studied how efficient a steam engine can be. He believed in the caloric theory of his time, in which heat is a fluid that is neither made nor destroyed. It flows from hot to cold and drives the engine, as water drives a mill when it runs downhill. The caloric theory was later given up: heat is not a fluid, and it is not conserved. But Carnot’s conclusion stayed. An engine that works between two temperatures has an upper limit of efficiency, which depends only on the two temperatures and not on the material or the design. In 1850 Clausius reworked it. He dropped the assumption that caloric is conserved and kept Carnot’s conclusion, and it became the source of the second law of thermodynamics [@carnot1824; @clausius1850]. [record]

The phlogiston theory is gone. The gas that Priestley made while he believed in it is still here, and today it is called oxygen.

This gives a concrete answer to why knowledge can accumulate. What accumulates is not whole structures, which often have to be replaced. It is the parts that can be taken out of an old structure and used further in a new one, which @sec-waysout calls building blocks. And whether a part can be taken out depends on whether the original structure worked in segments. [judgment]

## How many people must learn something for it to last {#sec-in-passing}

So far everything has been about the structure itself. Even the best structure has to be passed on by people, generation after generation, and mistakes happen on the way. How accurately must it be passed on, and to how many people, for it to last?

Shrink the question as far as possible. The first person knows an answer, which can only be “yes” or “no”. They tell several people, each of whom tells several more, and so it goes on from generation to generation. Each time there is a certain chance of hearing the opposite. After many generations the later people come together and compare what each has heard. Can they still tell what the first answer was?

If each tells only one other, it does not last. With a 10% chance of a mistake each time, after nine times only 57% are right, which is about the same as blind guessing.

Telling more people is better, because later people can compare. But more people are not always enough.

```{figure}
//| figure: passing
//| label: fig-passing
//| fig-cap: "A “yes or no” answer, passed on once per generation. The vertical axis is the chance of being right when one guesses by what the majority of a generation says. When mistakes are few, telling two people is enough for it to last. When they are many, telling three is not enough either. The numbers are computed; the derivation is in Appendix F."
```

The exact limit is a very simple formula. Let each person tell $b$ people, and let the chance of a mistake each time be $\varepsilon$. When
$$
b \times (1 - 2\varepsilon)^2 > 1
$$ {#eq-in-passing}
the later people together can always do better than blind guessing by a fixed amount, however many generations lie between. When this condition is not met, the longer the time, the closer they come to blind guessing, whatever way of comparing they use [@bleher1995; @evans2000]. [theorem]

The $1 - 2\varepsilon$ in the formula can be called the accuracy. It is 1 when there are never mistakes, and 0 when half of what is said is wrong, which is the same as talking at random. Numbers and accuracy can make up for each other. If the accuracy is halved, it takes four times as many people to make up for it. When things are passed on very inaccurately, a little more accuracy saves many people: with a 25% chance of a mistake one has to tell 5 people, and with 20%, 3 are enough. When things are already accurate, a little more makes no difference: with a chance of 5% or of 1%, the number is 2 either way. [model]

Knowledge passed on by word of mouth is easily lost, and this gives one possible reason. A master who trains only one apprentice only gains time, however careful the teaching. For the knowledge to last, everyone has to teach at least two people, the mistakes have to be few enough, and those who come later have to compare what each of them has heard. With two people taught, the chance of a mistake each time has to be below about 14.6%; with three, below about 21%. [model]

Writing, printing and experiments that can be repeated do something else: they let later people skip the many generations between and compare directly with the original. Each comparison amounts to starting again from the first generation.

The original can make a great difference. Suppose each generation passes the answer on to only one person, with a 1% chance of a copying mistake each time. Without an original, after a long time the chance of being right falls to one half. If each person has one chance in ten of copying straight from the original, then the chance of being right stays above 91% however many generations there are, and there is no longer any need to pass it on to more people. [model] The condition is that the original still exists and that someone can read it. @sec-tools said that tools change what people can see. Here they also change how far knowledge can travel.

The model has plain limits too. Real knowledge is more than yes and no, and those who learn it also notice when things do not fit together and correct the mistake themselves. If a structure can be checked by itself, such as a proof with every step written out, each generation can find the copying mistakes, and mistakes do not pile up from one generation to the next. This is one more reason why structures that work in segments and can be checked survive more easily.

## Counterexamples {#sec-in-counterexamples}

The examples so far share a fault. We see the structures that survived, and few people know of those that disappeared. Those who study companies have long warned that lessons drawn only from the companies still alive are wrong: a risky practice can look beneficial among the survivors even when it has no benefit at all [@denrell2003].

So one has to look for cases that do not fit. There are three kinds.

**It works in segments, or is easier to use, and did not survive.** In 1977 the International Organization for Standardization began to design a set of rules for communication between computers, called OSI. It divides communication into seven layers, and each layer can be given to different people. The division was very thorough, and many governments supported it. By the mid-1990s it had lost to another set of rules, TCP/IP, which is today’s internet [@russell2013]. TCP/IP has layers too, only less strict ones, so the example shows only that segments alone are not enough. During the French Revolution the government introduced decimal time, with ten hours in a day and a hundred minutes in an hour. It is easier to calculate with than time in sixties, and its compulsory use ended after little more than a year. The decimal length and weight introduced by the same government, the meter and the gram, later spread over the world [@decimaltime]. [record]

**The content survived, the notation disappeared.** In 1879 Frege invented a two-dimensional notation for logic, the *Begriffsschrift*. It draws sentences as branching lines and has a rule for every step of inference, and modern logic starts from it. According to a scholar who has studied it, no author other than Frege himself is known to have used it in published work. Frege complained that he was caught in a circle: people would learn it only once they saw its use, and he could show its use only once they had learned it. Peano and Russell later rewrote its content in another notation, written in a line, which has come down to us [@schlimm2018]. [record] Translation, in the sense of @sec-cost, saved the content here.

**It has no rule, and it survived.** English has a set of irregular verbs whose past tenses can only be memorized one by one. Researchers followed 177 of them. After more than a thousand years, 79 had become regular and 98 were still irregular. The more common the verbs, the larger the share that remained: a verb used a hundred times less often becomes regular ten times faster [@lieberman2007]. [record] What is used every day can be remembered without a rule.

These examples show that working in segments does not guarantee survival, and neither does being easy to use. Whether a structure that does not work in segments can survive for long is another question, for which this chapter has found no reliable example. How many people use a thing, and whether anyone starts, matters a great deal: @sec-lockin described such a threshold. The irregular verbs give a hint: what somebody uses every day can be remembered without rules. Rules and segments help with what is not used often and has to be handed on through books and schools. Most knowledge is of this second kind. [judgment]

All that this chapter can state, then, is a tendency: other things being about equal, a structure that works in segments is easier to hand down. How strong the tendency is, no data say. [judgment]

## What Bourbaki left behind {#sec-in-bourbaki}

Seen in this way, the result for Bourbaki is rather neat.

Some things stayed. One is the sign ∅ for the empty set, which Weil recalled taking from the Norwegian alphabet. Another is the set of words “injective”, “surjective” and “bijective”, which they fixed and which English-speaking mathematicians took up within a few years [@millerWords; @millerSets]. A third is the clear and uniform way of writing that starts from axioms [@corry1992].

Their formal definition of “structure” did not stay. As @sec-structure says, the later volumes of the *Elements of Mathematics* themselves seldom use it, and other mathematicians use it even less.

Their logical foundation did not stay either. It defines “there exists” by means of a special sign, which is very economical and very long to write out. The logician Mathias calculated that if all abbreviations are expanded, the definition of the number 1 has more than 4.5 trillion symbols [@mathias2002]. Nobody writes it that way, and Bourbaki itself used only the abbreviations. What the number shows is that this part cannot be used as it stands. [record]

What stayed is precisely what others could take away by itself. Using the word “bijective” does not require accepting their view of mathematics. The formal definition is of use only to someone who has accepted the whole framework. [judgment]

One could perhaps say that Bourbaki stalled as a unified structure and was very successful as a collection of parts. Some of the words and signs are still used in mathematics textbooks today.

## Limits of this chapter {#sec-in-limits}

This is the chapter with the weakest claims in the book. It relies mainly on chosen examples, and there is no way to know how many structures have disappeared or what they looked like. There is also no ready measure of “working in segments” yet: different people may judge the same structure differently. Whether the segments form a cycle, however, can be checked, and may become part of a measure. Nor are finer segments always better. A simulation of how to split a system into modules found that with too fine a split the parts disturb one another and improvement comes to a halt [@ethiraj2004]. The story of the watchmakers assumes that the division into units has been settled. It does not tell us how to find a suitable one.

A serious test could choose a field and list all the new concepts proposed in some period. First judge, without knowing the outcome, whether each works in segments. Then see which ones remain after several decades. This can be done. This book has not done it.

## Side topic: How much to constrain {#sec-in-constraints}

The more rules, the less one can do. This is true for one person. For a group of people it does not have to be.

The Chinese quatrain with five characters to a line fixes twenty characters, the rhyme and the pattern of tones. It looks restricted on every side, and yet for more than a thousand years countless people have written different poems in it. The rules fix the form. Writers do not have to invent a new form each time, readers know what to attend to, and the remaining effort goes into the content.

On the internet there is a fictional project written by many people, the SCP Foundation. It requires each piece to be written as a sober file: a number, a class, the containment procedures, and then the description. The content can be anything strange. With the form fixed and the content open, many people who do not know one another can write stories that fit together [@scpwiki].

The two examples are arranged in the same way: they fix the **interface** and leave the content open. An interface is the place where parts meet. When it is fixed, the parts can be made separately and still be put together afterwards. There should also be few interfaces. With too many details fixed there is no room to create anything. With nothing fixed, the pieces do not join. [judgment]

This is another way to look at whether a structure can be handed down. First look at where the rules are: they help only at the places where the parts meet. Then look at whether the rules at those places are few enough.
