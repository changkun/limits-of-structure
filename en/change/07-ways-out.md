---
status: done
synopsis: Small steps, new structures built inside old ones, signals from outside, several structures side by side. Which obstacle each of the four ways lowers, and which kind of limit it deals with.
---
# Breaking Out: Four Ways Past a Standstill {#sec-waysout}

@sec-lockin began with the early morning of September 3, 1967, when all the cars in Sweden moved to the right side of the road at the same time. Parliament passed a bill, the government prepared for four years, and when the moment came, one order was given and everyone switched together.

Science and mathematics have no such government. Nobody can announce that from the first of January next year all papers will use the new concepts and all textbooks will be rewritten at once. Yet new structures have replaced old ones again and again. Most of the time nobody gave an order. How did they do it?

This chapter describes four ways. Three points come first.

First, “getting past a standstill” means that a new structure has been adopted. It does not assume in advance that the field was locked in. @sec-lockin explained that real lock-in is very hard to prove.

Second, the four ways are about how **structures** change. @sec-tools discussed stellar parallax: astronomers only changed to better instruments, and a problem that had waited almost three hundred years was solved. That is a different situation, and is not one of the four.

Third, some obstacles are only arrangements made by people, and it is enough to remove them. The mouse agreements and the Cambridge examination in @sec-lockin are both of this kind, and they are not among the four either.

## The quantities in the threshold formula {#sec-wo-threshold}

@sec-lockin has a small model of when a person is willing to switch. If the share of the others who have switched is $p$, switching pays when
$$
p > \frac{1}{2} - \frac{\varepsilon - K/T}{2t} .
$$ {#eq-wo-threshold}

Here $\varepsilon$ is the extra benefit of each use of the new structure, $K$ is the cost of learning it, $T$ is the number of uses to come, and $t$ is the cost of one translation when working with someone who has not switched. Besides this formula, one more thing matters a great deal: who deals with whom.

:::: {.table #tbl-four-ways title="What each of the four ways changes"}
| Way | What it mainly changes | Helps only when |
|---|---|---|
| Split one large step into small ones | The ratio of the benefit of each step to the cost of translation | The cost of translation falls by more than the benefit |
| Build the new structure inside the old one | The cost of translation $t$, the cost of learning $K$, and doubts about the new structure | The benefit of the new structure exceeds the cost of learning |
| Signals from outside | The benefit of the old structure falls, which means that $\varepsilon$ grows | There is already another structure to switch to |
| Several structures side by side that can be translated into one another | The share of the people around who have already switched | The share nearby exceeds the threshold |
::::

@tbl-four-ways is the outline of this chapter. [judgment] Doubts about the new structure have no term of their own in the formula. The four ways are taken in turn below.

## The first way: splitting a large step into small ones {#sec-wo-steps}

The economist Ellison used an analogy: how does a mouse become a bat? If a wing needs three changes to appear at the same time, the wait is practically endless. If the three can come one at a time, and the animal can survive with each of them on its own, it goes much faster [@ellison2000].

Put into numbers: suppose that each change has a 1% chance of appearing in each generation. For all three to appear at the same time takes 1 million generations on average. If they come one at a time, then even when every step has the same chance of being undone, getting through all three takes only 600 generations on average. [model]

So small steps can shorten the wait greatly. But there is one condition, which is often overlooked: every step in between has to stand by itself.

With @eq-wo-threshold this can be seen more clearly. Split one large step evenly into two, and the benefit of each step is halved. If the cost of translation of each step is exactly halved too, then $\varepsilon$ and $t$ are both divided by 2, and the threshold does not move at all. The change now has to be made twice, so the whole takes twice as long. The threshold falls only when the cost of translation between neighboring steps falls by more than the benefit.

```{figure}
//| figure: steps
//| label: fig-steps
//| fig-cap: "How long it takes until nine in ten people have completed a change that is split into several steps. There are 24 people, everyone deals with everyone, and one time in ten a choice is made at random. When the change is made in one step, the cost of translation is 4 times the benefit. The cost of learning is not counted. Each division of the vertical axis is a factor of 10. The numbers are computed from the model in @sec-lockin."
```

@fig-steps compares two cases. When the cost of translation shrinks in proportion, more steps are slower, and five steps take close to 600,000 rounds. When the cost of translation shrinks faster, two steps already bring the wait down from about 120,000 rounds to around 480. With five steps the threshold of each step is below zero: even if nobody around has switched, there is no loss in switching first. [model] “Faster” is an assumption here: when the change is split into $m$ steps, the cost of translation shrinks to $1/m^2$ of what it was. There are no data to support it, and it serves only to show the direction.

Cheap translation between neighboring steps is what engineers call **compatibility**.

Programs on web pages provide a complete example. Browsers understood only one language, JavaScript, which is flexible but does not run fast. In 2013 engineers at Mozilla introduced asm.js [@wagner2013]. It is a subset of JavaScript that uses only the forms that are easy to translate into machine instructions. A program written in it still runs in an old browser that has not been changed in any way, only more slowly. In a browser with special support for it, it runs much faster. The people who wrote programs did not have to wait for the browsers, and the browsers did not have to wait for them.

In 2015 several of the main browser makers announced that they would work together on a new format, called WebAssembly [@wagner2015]. The first version could do the same things as asm.js, and it came with a program that converted it into asm.js, so that old browsers could use it too. In 2017 the main browsers all supported it [@haas2017]. One browser then began to run asm.js programs by converting them directly into WebAssembly. The stop along the way had done its work, and the new structure took over from it. [record]

In these four or five years there was no single day on which everyone had to switch together. There were agreements, but only among a few browser makers. The people who wrote programs and the people who used web pages did not need to agree on anything.

## The second way: building the new inside the old {#sec-wo-inside}

The second way is to make the new structure out of the material of the old one, so that people who do not believe in the new structure can check it too.

In the early 19th century some people had already studied seriously a geometry in which many lines parallel to a given line can be drawn through one point. It was strange, and no contradiction had been found in it, but nobody could guarantee that none would be found later. Most mathematicians did not want to pay attention to it.

In 1868 Beltrami gave a model [@beltrami1868a]. Take a circle in the ordinary plane, look only at its inside, and call its chords “lines”. Draw a diameter in the circle and choose a point above it. Through this point many chords can be drawn that do not meet the diameter inside the circle. The “many parallels” of the new geometry have become a figure that can be drawn in the old one. From this, later mathematicians drew a strong conclusion: if there is a contradiction in the new geometry, then replacing each word by its meaning in the circle gives a contradiction in the old geometry [@arcozzi2011]. [theorem] People who trusted that the old geometry has no contradiction then had to grant that the new one has none either.

What this method removes first of all is doubt. It also lowers the cost of translation and the cost of learning. There is no need to accept a new view of the world first. Every step can be checked with familiar things.

Computer science has a similar case. Around 1962 Hart and Levin wrote, in the language Lisp, a program that translates Lisp into machine instructions, which is called a compiler, and then had it compile itself [@hartlevin1962]. The compiled functions were about 40 times faster than before. The new tool grew out of the old one, and once it had grown, the old layer could be taken away.

This ability of something to “make itself by means of itself” is called bootstrapping. It easily suggests a law: only structures that can bootstrap themselves can go on growing, and those that cannot will come to a standstill in the end. Unfortunately counterexamples are common. HTML can only describe web pages. It cannot be used to write a browser, still less to write itself, and yet it has been in use since 1990, for more than thirty years, and most of the new things on the web grew on top of it. The most widely used implementation of the language Python is written in another language, C [@pythonref], and Python has kept expanding all the same.

So the more important question is whether other people can make things in the structure that its designers did not think of. [judgment] The geometry in the circle and the programs on web pages both meet this test. Whether a structure can make itself matters little.

## The third way: signals from outside {#sec-wo-signals}

The first two ways both start from the inside. But a structure often has no rule that says “when to give me up”. Formal systems have no such rule: axioms do not change by themselves because a hard problem has gone unsolved for a long time. The rules of a field are vaguer, and usually amount to “try again”.

The signal often comes from outside, and says that the old structure does not match the things it talks about.

The ellipse on which Mercury circles the Sun is itself slowly turning. In Newton’s mechanics, the pull of the other planets explains most of this, and a very small remainder is left unexplained. The difference that Le Verrier calculated in 1859 was 38 arcseconds per hundred years (one degree is 3,600 arcseconds) [@leverrier1859], later corrected to about 43 arcseconds. If this difference alone turned the ellipse, one full turn would take three million years. [record]

How could so small a difference overturn a theory? At first it overturned nothing. Le Verrier had earlier solved a similar puzzle with the same mechanics. Uranus did not move as it should. He inferred that there was another planet farther out and calculated its position, and people found Neptune there. So he did the same for Mercury, and inferred that there was another planet near the Sun, which was named Vulcan. Some people reported that they had seen it. For several decades afterwards astronomers searched again and again during solar eclipses, and by 1908 it was largely settled that there was nothing there.

In 1915 Einstein’s general theory of relativity gave the 43 arcseconds without any adjustment [@janssenrenn2021]. [record] What he was looking for was a theory of gravitation compatible with relativity. The number for Mercury served to test it.

Two things in this story should be remembered. The signal from outside was real, and of the several repairs proposed at the time for the old structure, not one was confirmed by observation. But the signal said only “something is wrong here”. It did not say what to change. The same person used the same method twice. Once it led to Neptune, and once to Vulcan, which does not exist.

For a signal to have an effect, someone also has to listen. If every anomaly is treated as an error of measurement, the signal might as well not have come. So this way also depends on the next one: there always have to be people elsewhere who have already prepared other explanations.

## The fourth way: several structures side by side {#sec-wo-coexist}

The fourth way is that different people use different structures at the same time. When one place stalls, others are still moving ahead.

The history of stomach ulcers is an example of the opposite. It shows what happens after other ideas have been cleared away completely. In the early 20th century some people suspected that ulcers were caused by bacteria. In 1954 Palmer examined samples from the stomach and found no bacteria that could live there, and from then on hardly anyone studied the idea. Only in 1984 did Warren and Marshall publish their finding of bacteria in the stomach. The two received the Nobel Prize in 2005. The philosopher Zollman argues that in those thirty years the news traveled too fast and too uniformly, and that everyone gave up a correct path on the basis of the same wrong result [@zollman2010].

With simulations he showed that a group of researchers who are in less contact with one another have a better chance of reaching the right conclusion, only that it takes them more time [@zollman2007]. Others later changed the settings of the model and found that this advantage appears only in a small range: few people, few data, and a very small difference between the two practices. Outside that range, less contact only means slower learning [@rosenstock2017]. [model] So it cannot be said that the more disagreement, the better. What can be said is that before there is a reliable conclusion, keeping disagreement for a while is often useful. *Consensus* discusses this from the point of view of group decisions in [Chapter 25](https://changkun.de/consensus-theories/en/organization/25-revisable.html).

Variety alone is not enough. If everyone uses their own language and nobody can read the others, there are only many separate standstills. For a good structure from elsewhere to help, it has to be possible to translate it. As @sec-cost said, when translation is cheap, those who stay where they are can use results from elsewhere too. This has another side: as @sec-lk-bilingual said, when some people translate for the others, the others need to switch even less. So what translation reduces first is the harm of a standstill. Whether the old field itself switches still depends on how many of the people nearby have switched.

The economic historian Mokyr explains early modern Europe with similar reasons [@mokyr2016]. Europe was politically divided, and a person suppressed in one country could move to another and go on writing. At the same time scholars shared a circle of correspondence that crossed borders, in which they wrote to one another and criticized one another in a common language. Division preserved different ideas, and correspondence let them spread. This explanation is disputed. Some hold that ideas and a few individuals alone cannot explain economic growth, and that institutions, wars and shocks from outside have to be part of the account [@hodgson2022]. [record] It does, however, state the two conditions clearly: **there have to be differences, and there have to be ways across**.

The philosopher Chang goes further. He studied the history of chemistry again and argues that some of the theories that were discarded were given up too early, and that several practices side by side are better for chemistry. He therefore calls for actively cultivating several systems [@chang2012]. Whether one agrees with him or not, this shows how the fourth way differs from the first three. It does not depend on some person finding a better structure. It depends on other structures not having been cleared away beforehand.

More choice is not always a good thing either. The mathematician Braess gave an example in 1968. Six streams of cars are divided evenly between two routes, and every car takes 83. Then a new road is built that looks very fast, every car picks the fastest way for itself, and every car ends up taking 92 (the original paper gives no unit of time) [@braess2005]. [model] The extra choice changes what everyone does, and the result may be worse for all of them. Structures side by side have a price too, for a different reason. If everyone has to work every day with people who use another structure, the cost of translation eats up the benefit of variety.

## Which limit each way deals with {#sec-wo-extensions}

@sec-li-extensions said that there are only three cases of extending a theory. An added axiom gives old questions an answer. An added word that can be defined makes old sentences shorter. An added word that cannot be defined lets distinctions be seen that could not be made before. How are the four ways related to these?

First, small steps and new structures inside old ones. The “lines” inside the circle are defined in the words of ordinary geometry, and asm.js is part of JavaScript. In these two examples everything new can be explained in terms of the old, so it belongs to the second case. No more can be done than before. It has only become cheap, or credible. This also explains why these ways are easily accepted: a doubter can turn every new word back into old ones and check for themselves.

Signals from outside and structures side by side are different. Ptolemy’s system can also compute how Venus goes through its phases, but the result does not agree with what the telescope shows. The small extra turning of Mercury can be stated clearly in the terms of Newton’s mechanics, and Newton’s mechanics cannot explain it. So what signals bring, first of all, are facts that the old theory does not yield or that even contradict it. This corresponds to the first case, and sometimes it also forces people to withdraw an old rule. Structures from elsewhere may in addition bring concepts that cannot be defined in the old words, and that is the third case. Both are hard to accept, for different reasons. Facts that do not fit are often taken for errors, or for signs of a cause not yet found, which is how the planet Vulcan came about. A word that cannot be defined is not understood by people inside the old structure, and so they see no need for it.

:::: {.table #tbl-ways-kinds title="The four ways and the three cases"}
| Way | What it brings | Which kind of limit it can get past | Why it is hard |
|---|---|---|---|
| Small steps; new structures inside old ones | Mostly words that can be defined | Hard to find | It looks like only another way of putting things |
| Signals from outside | Facts that the old theory does not yield, or that contradict it | Unprovable; sometimes an old rule has to be withdrawn | Often taken for an error |
| Several structures side by side | Possibly words that cannot be defined | Undefinable | People inside the old structure do not understand the new word |
::::

This correspondence is only an analogy and has not been proved. [judgment] A field of study has not written out all its axioms, and it is often hard to say whether something “can be defined by old words”. One thing is certain, though: **adding only words that can be defined does not lead past the limits of a vocabulary.** However many are added, each can be turned back into old words, and two situations that the old words cannot tell apart remain the same. [theorem] To tell them apart, somebody has to add a word that cannot be defined, and this word often comes from another structure.

## The trouble with an overall system {#sec-wo-supersystem}

Some will think of a more thorough solution: build one overall system that observes all structures and judges which of them has stalled, and when to exchange it for which other one.

This system is itself a structure. It too settles what to look at, what not to look at, and what counts as a “standstill”. It too will have things it cannot see, and will need others to judge whether it has stalled. Building a still higher system to watch over it only pushes the question up one level.

If this system is written with complete precision, more can be said. There are two difficulties.

**It cannot be certain that a field will stay at a standstill forever.** Being certain that “there will be no new structure from now on” is much like being certain that “this program will never stop”. @sec-li-diagonal said that no program can answer all such questions. @sec-li-revising said that there is a way if answers may be changed: first say “there will be no more”, and as soon as a new structure appears, change the answer. The last answer of such a system is always right. But until a new structure appears, it does not know whether it will have to change its answer. [judgment] It can be a good record keeper. It cannot be the final judge.

**It cannot vouch for itself.** Suppose it finds that it needs to be improved and writes a new version, which can prove no less than it can, and suppose it knows this. Before changing to the new version, it would like to prove that whatever the new version proves is right. It cannot. Whatever it can prove itself, the new version can prove too. So if it could vouch for the new version, it could also vouch for itself: for every sentence A it could prove “if I prove A, then A holds”. @sec-ba-self gave Löb’s theorem: it could then already prove every A, and so it would contradict itself. [theorem] What it can vouch for in this way are successors weaker than itself. If at each step it changed only to a version it can vouch for, it would become weaker and weaker. Yudkowsky and Herreshoff studied this difficulty and found two ways around it, which by their own account solve only part of it [@yudkowsky2013].

What is done in practice is not to ask for a proof. The new version first runs beside the old one, their results are compared, and if something is wrong the old one is put back. The trust gained in this way comes from experience and can be withdrawn at any time. People use the same method when they accept a new structure.

Humanity has no such overall system. Nor, judging from the examples above, did anyone stand outside all structures and act only after seeing everything clearly. The authors of asm.js wanted games on web pages to run a little faster, Beltrami wanted to understand surfaces, and the people who watched Mercury were calculating the positions of planets. Getting past a standstill depends on many local actions, together with the conditions that let these actions connect with one another. [judgment]

## How to tell that a standstill is over {#sec-wo-ended}

How can one see that a new structure has really been adopted? More papers and more products do not show it.

A machine can go on writing new sentences without end, none of which anyone has ever written before. There are more games of Go than anyone could count, and each one is new, while the rules of Go have not changed. Within a fixed structure, new examples can be endless. So the time of the highest output may also be the very time of a standstill, because everything is ready and only has to be applied again and again.

The real change is that new **building blocks** appear: parts that can be used again and again later to make other things. The concept of a “group” is a building block. With it, dozens of different arguments became one. A library of functions in programming is another. What a building block changes is the cost of everything that is done afterwards.

This gives a test that can be carried out. Add the new thing to the vocabulary, and see whether everything that already exists can now be written more briefly. If the vocabulary has grown a little and the whole content has shrunk by more, it is a new building block. The side topic of this chapter uses a small example to show how to calculate this.

This test can measure only one class of building blocks. @sec-li-extensions divided new words into two classes. Those that can be defined by old words are useful only because they save length, so length can measure them. “Group”, relative to the arguments it sums up, and a function in a library, relative to the code it contains, are both of this class.

Those that cannot be defined are useful first of all because they let people see distinctions that could not be seen before. They may make the old content shorter, or they may not do so at all, because the old content contains no such distinction. The bacteria under the microscope did not make the earlier medical books any shorter. Measured only by the length it saves, such a building block may score zero. To recognize it, one has to ask a different question. Are there two situations that used to count as the same and can now be told apart, and once they are told apart, does what happens later really differ? [judgment]

So to judge whether a standstill is over, two things have to be looked at: whether the existing content can be written more briefly, and whether things that could not be told apart have been separated. If neither has happened, no amount of output counts.

The two tests share a limit. They look only at the existing content, and cannot see what a new building block will bring in the future. When adjoint functors were proposed, only some of the examples were known, and their greater use appeared only later.

## Outside Bourbaki {#sec-wo-bourbaki}

Bourbaki did not adopt category theory. What became of category theory?

It grew up elsewhere. In 1956 Cartan and Eilenberg published *Homological Algebra*, which was the standard textbook of the field for more than ten years afterwards. In 1957 Grothendieck published a very long paper that rewrote homological algebra with more general categories, and later he used categories to rebuild algebraic geometry.

All three were members of Bourbaki. According to Krömer’s research, Grothendieck’s paper was at first conceived for a Bourbaki draft. In November 1956 he said that the manuscript had already been sent to a member to be typed, and that at the same time it had been submitted to a journal in Japan [@kromer2006]. [record]

This was the fourth way. The new language first came into use in the circle of homological algebra. This fits the model of @sec-lockin: when enough of the dealings are inside the circle, the new structure can last even if nobody outside switches. There are no data on how much of these people’s dealings was inside the circle, so this is only one explanation. [judgment] The same people wrote books in Bourbaki and published their own papers outside it. Two structures existed side by side, and they themselves did the translating between them.

One series of books did not bring mathematics to a stop, because it was not the only place where mathematics was written. [judgment]

## Limits of this chapter {#sec-wo-limits}

The four ways were generalized from examples, the examples were chosen by the author, and most of them ended well. Structures that took the same ways and failed are seldom recorded. So this chapter can show that these ways **can** lead through. It cannot show how good the chances are for those who take them.

There are also facts that do not support this chapter. The United States has allowed the use of the metric system since 1866, a law of 1988 calls the metric system the preferred one, and conversion between feet and meters is exact and cheap. In daily life people still use feet and pounds [@nistmetric]. Translating the numbers is cheap, but machine tools, parts, standards and habits are not. In the formula of @sec-lockin, these belong to the cost of learning. When the cost of learning is large enough, it may pay to stay put, however cheap translation is.

A new structure that has appeared does not always last. Which ones can? That is the question of the next chapter.

## Side topic: Testing for a new building block {#sec-wo-component}

The main text said that if adding a new word makes the total length of the vocabulary and the whole content shorter, the word is a new building block. In information theory this idea is called minimum description length [@rissanen1978]. It is related to the shortest description discussed in @sec-cost, but it compares lengths only within a chosen vocabulary. In recent years it has also been used to let programs find automatically, in large amounts of code, the fragments that are worth turning into functions [@ellis2021; @bowers2023].

Here is an example that can be worked out by hand. There are three formulas, one to a line:

- `x*x + y*y`
- `a*a + b*b - c*c`
- `p*p*3`

Count each letter, digit and sign as 1, and do not count spaces. The three lines have 23 symbols in all. Shapes like `x*x` and `a*a` appear six times. Give the shape a name with the rule `Su = u*u`, which takes 6 symbols. The three lines become `Sx + Sy`, `Sa + Sb - Sc` and `Sp*3`, 17 symbols in all. With the definition that makes 23, exactly as many as before. So in these three lines the “square” has not saved anything yet. From here on, each further occurrence adds 3 symbols in the old notation and only 2 in the new one, which saves 1.

In general, suppose that a piece of content of length $L$ occurs $n$ times. Give it a name. The definition takes $L + 1$, and after that only the name is written each time. The length saved is
$$
nL - \bigl(n + L + 1\bigr) = (n-1)(L-1) - 2 .
$$

This assumes that the content is exactly the same at every occurrence, and the equals sign in the definition is not counted either. In the example above the letter changed each time and had to be written after the name, so the saving is smaller.

The table below gives the number of symbols saved. A negative number means that the text becomes longer:

| Length $L$ | Used 2 times | Used 3 times | Used 4 times |
|---|---|---|---|
| 2 | −1 | 0 | 1 |
| 3 | 0 | 2 | 4 |
| 4 | 1 | 4 | 7 |

The longer the content and the more often it is used, the more it deserves a name. Content that is used only once does not deserve one, however long it is. Content of a single symbol does not deserve one, however often it is used.

One more cost has not been counted. With every word added to the vocabulary, readers and writers have more words to choose from. So a new word has to be used often enough to make up for the burden it brings. This is perhaps one simple reason why some new concepts have not lasted.
