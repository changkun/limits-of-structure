---
status: done
synopsis: Everyone would be better off switching together, and still the switch does not come. Three conditions for lock-in, where things settle in the long run and how long it takes, and six examples compared.
---
# Lock-In: Why Better Structures Go Unused {#sec-lockin}

On October 16, 1955, Sweden held a referendum on whether its people were in favor of changing from driving on the left to driving on the right. Of the votes, 82.9% were against and 15.5% in favor. The rest were blank [@sweden1955]. [record]

In principle Sweden had quite a few reasons to change. Its neighbors all drove on the right. More than nine in ten of the cars Swedes drove had the steering wheel on the left, a design meant for countries that drive on the right. When cars keep to the left, a driver sitting on the left is next to the edge of the road, and can hardly see the oncoming traffic when overtaking. Head-on collisions on two-lane roads were therefore common.

The referendum was not binding. Later the number of cars grew from 500,000 to 1.5 million, with more expected, and the later the change came, the more it would cost. In 1963 parliament passed a bill for the change. At 5 o’clock in the morning of September 3, 1967, all the cars in the country moved to the right side of the road together [@dagenh].

Twelve years lay between the referendum and the change, and two difficulties were involved. The first is that nobody can change alone: when everyone else keeps to the left, one person keeping to the right will only crash. The second is that people may not want to change even together. Whether to change together was exactly what the referendum asked, and most people still said no. New road signs, rebuilt junctions, different headlights and new habits all had to be paid for at once, while the benefit would come only later and little by little.

A field that changes its structure meets the same two difficulties. The two chapters before this one were about why people do not see a better structure. This chapter asks: once they have seen it, why do they still not switch?

People often call this situation lock-in. Roughly speaking, lock-in means that everyone would be better off switching together, and yet the switch never comes. This chapter first uses a small model to show under what conditions one person is willing to switch. It then sets three conditions for lock-in, looks at how data and history can help to judge, and finally returns to Bourbaki.

## Coordination problems {#sec-lk-coordination}

Which side to drive on makes little difference in itself. What matters is doing the same as others. Notation, definitions, textbooks and keyboard layouts have this side too: the more people use one, the more convenient it is. They are much simpler than the structure of a field, but the difficulty that comes from “doing the same as others” is easiest to see in them.

When everyone uses the old one, the old one is the best to use. When everyone uses the new one, the new one is. Both situations are very stable, because in either of them a person who changes alone loses. A problem of this kind is called a coordination problem. [Chapter 1](https://changkun.de/consensus-theories/en/coordination/01-conventions.html) of *Consensus*, another book by the author, is devoted to it.

One conclusion follows. An inferior practice can last for a long time without anyone being foolish and without anyone standing in the way. Everyone sees clearly, everyone’s choice is reasonable, and the whole still never changes. [model]

Knowledge differs from roads in one respect. On the road there is no middle course: two cars that do not agree will collide. Two mathematicians who use different languages can still work together, as long as someone rewrites what one side has written into a form the other side can use. This book calls that translation. @sec-cost explained that translation sometimes takes almost no effort, and is sometimes so expensive that nobody is willing to do it. So the question is: how does the cost of translation affect whether people switch?

## The cost of translation and the adoption threshold {#sec-lk-threshold}

Imagine a group of people, each of whom uses the old structure or the new one. The new one is better: each use of it brings 1 unit of benefit more than a use of the old one. When two people work together and use different structures, each of them pays the cost of one translation, written $t$. Here $t = 4$ means that one translation costs as much as the extra benefit of using the new structure four times.

Suppose further that a share $p$ of the others have switched. There are then two choices:

- Use the new one. Each use brings 1 more, but dealing with people who still use the old structure requires translation, which costs $(1 - p) \times t$ on average.
- Use the old one. There is no extra benefit, and dealing with people who have switched requires translation too, which costs $p \times t$ on average.

Comparing the two, switching pays better when:

$$
p > \frac{1}{2} - \frac{1}{2t}
$$ {#eq-lk-threshold}

The number on the right is the threshold: switching pays only when more than this share of the others have switched. @fig-threshold shows how the threshold changes with $t$. [model]

```{figure}
//| figure: threshold
//| label: fig-threshold
//| fig-cap: "The more expensive translation is, the higher the threshold. Without the cost of learning, the threshold never exceeds one half. The cost of learning is discussed in the next section, and can be left at 0 in the figure for now. Computed for this book."
```

Three points in the figure deserve attention.

First, without the cost of learning, the threshold is always below one half. The new structure is better, so there is no need to wait until a majority has switched.

Second, when translation is very expensive, the threshold is close to one half. Roads are the extreme case. There is no way to translate, and cars that do not agree collide, a cost far larger than the benefit of driving on the right. Nearly half of the people then have to act at the same time. Individuals cannot bring this about. Only the government can, by fixing a day.

Third, when a translation costs less than the benefit of the new structure, switching pays even for one person alone. In this model, if translation is cheap enough, there is no lock-in.

The model is adapted from the standard model with which economists study how conventions form [@young1993; @kandori1993]. The standard version assumes that two people who do not agree get nothing. Here, two people who do not agree have to pay the cost of translation instead.

Cheap translation has another side. Farrell and Saloner studied converters between two incompatible technologies [@farrell1992]. They found that with converters the degree of compatibility reached in the end is sometimes lower. So cheap translation does not necessarily bring everyone to the new structure, and two structures may exist side by side for a long time. For the question of this book, that is not a bad thing: those who want to use the new structure can already use it. [judgment]

Nor does cheaper translation always lower the threshold. @sec-co-rate points out that the easier it is to translate results from elsewhere, the smaller the extra benefit of switching. Suppose that the benefit of the new structure is always a quarter of the cost of translation. Then for $t$ equal to 2, 4 or 8 the threshold is 37.5% every time. So whether cheaper translation lowers the threshold depends on whether the benefit of the new structure shrinks more slowly. If it does, the threshold falls. If it shrinks just as fast, the threshold stays the same. [model]

## The cost of learning {#sec-lk-learning}

The calculation above leaves something out: a new structure has to be learned. The cost of learning is paid all at once, while the benefit comes a little at a time, with each later use.

The simplest way to count it is to spread the cost of learning over all the later uses. Suppose that learning the new structure costs 10, as much as the extra benefit of ten uses. $t$ is still 4, and without the cost of learning the threshold is 37.5%.

- With 20 uses to come, each use carries 0.5, and the threshold rises to 43.75%.
- With only 5 uses to come, each use carries 2, more than the benefit it brings, and the threshold rises to 62.5%. Even if six in ten of the people around have switched, it still does not pay to follow them. Cheaper translation does not help here: if $t$ falls to 2, the threshold goes up, to 75%.

This assumes that a later use matters as much as a use today. If people care more about the present, later uses have to be discounted, and the threshold is higher. [model]

Newcomers have more uses ahead of them. If learning again costs 10 and there are 100 uses to come, the threshold is only 38.75%. So waiting for a group of newcomers is sometimes easier than persuading the people already there. [model]

Research on typing has given a concrete figure for how high the cost of learning can be. In 1956 Strong ran an experiment for the US government in which ten skilled typists retrained on a different keyboard layout, practicing four hours a day. They needed far more than twenty-five days, which is over a hundred hours, to get back to their own earlier speed [@liebowitz1990]. [record] During those hundred-odd hours, skilled typists became beginners. People who have never learned to type have no such loss.

By this reasoning, the more skilled people are and the fewer years they have left, the less willing they are to switch. The physicist Planck made a remark that is often quoted. In substance it says that a new scientific truth wins because those who oppose it gradually die, and a new generation is familiar with it from the start [@planck1948]. It sounds plausible, but the data support it only to a limited degree. The paper by Azoulay and coauthors [@azoulay2019] mentions three earlier studies that tested whether older scientists are slower to accept new theories, and that found little support for it. Their own study does support Planck in another sense, which is explained below. So “the more skilled, the less willing to switch” can for now be treated only as a prediction of the model, and not as a fact.

The cost also grows with time. The more cars there were in Sweden, the more expensive the change became. The same is true of a field: every further textbook written in the old structure is one more to be rewritten in the future. [judgment]

The cost of learning and the number of uses in the formula are both about the future. The work already put into the old structure is not in it. That work cannot be recovered whether one switches or not, and by the model it should not affect the decision. Real people may not reckon this way. The records of Bourbaki’s congresses contain one possible case, which is taken up at the end of this chapter.

## Who deals with whom, and how fast a change spreads {#sec-lk-contact}

While the share is below the threshold, nobody moves, according to the model. In reality someone always tries, someone makes a mistake, and some newcomer picks one without much thought. As long as such accidents happen, the new structure will cross the threshold sooner or later. The question is how long that takes.

To answer it, add one rule to the model. Everyone reconsiders from time to time. Nine times in ten they choose what pays better at that moment, and one time in ten they pick either of the two at random. When everyone has reconsidered once on average, that is called a round. $t$ is 4, there is no cost of learning, and the threshold is 37.5%. At the start everyone uses the old structure, and the question is how many rounds pass before nine in ten have switched. @fig-waiting compares two cases: everyone deals with everyone, or people stand in a ring and each deals only with the two beside them.

```{figure}
//| figure: waiting
//| label: fig-waiting
//| fig-cap: "When everyone deals with everyone, the waiting time grows very fast with the number of people. When each deals only with the two beside them, it hardly changes. The lines are medians: half of the results are smaller and half are larger. The bands contain the middle 80% of the results. Each step on the vertical axis is a factor of 10. The results for everyone dealing with everyone are computed directly, and those for the ring come from 400 simulations for each number of people."
```

When everyone deals with everyone, the median is 84 rounds for 8 people, about 2,900 rounds for 16, and about 250 million rounds for 40. Within the range of the figure, every 8 additional people make the wait 34 to 46 times as long. In a ring it is 8 rounds for 8 people and 9 rounds for 40. Even for 160 people, who are not shown in the figure, it is only about ten rounds. [model]

When everyone deals with everyone, more than 37.5% of the people have to happen to try at almost the same time, and the more people there are, the rarer this coincidence is. In a ring, one person who happens to try may be enough. The neighbors on either side have two neighbors each. When one of the two has switched, then as they see it half of the people have switched, which is already over the threshold. It is enough that one neighbor follows before the first person goes back. The two then support each other, and the change spreads to both sides, one person after another. Ellison reached a conclusion that agrees with this [@ellison1993]: when people deal only with a few others nearby, a new convention can spread quickly, and when a large group meets at random, the convention left by history lasts for a long time.

A change spreads in this way only if the threshold is below one half. Once the cost of learning has raised it to 62.5%, one neighbor out of two is no longer enough, and the new structure can hardly spread.

This also shows what kind of circle can keep a new structure going. Suppose that four tenths of a person’s dealings are inside a circle, and that everyone in the circle has switched. The share this person sees is then at least 40%, which is already over the threshold of 37.5%. Even if nobody outside switches, there is no need to go back. The larger the share of dealings inside the circle, the easier it is to keep the new structure going. The smaller the circle, the greater the chance that everyone in it happens to try together. [model] @sec-waysout makes use of this.

The converse holds as well. Leave the accidental trials aside for now. If everyone in a circle of the old structure has more than 62.5% of their dealings inside it, the new structure cannot get in from outside. In 2000 Morris proved that this is the only obstacle: a new practice that starts with a few people fails to spread through a whole network of dealings exactly when there is always some circle that is knit this tightly [@morris2000]. [theorem] So a circle whose dealings are mostly inside can keep a new structure going, and it can keep an old one going too.

## People who know both structures {#sec-lk-bilingual}

So far everyone could choose only one. In reality there is a third kind of person, who learns both and uses whichever the other person uses.

Bilinguals are often called bridges. Can they help a new structure to spread? This can be worked out in the model above. When knowing both costs very little or a great deal, the outcome is the same with them and without them, and the new structure spreads everywhere. When the cost is moderate, they block the new structure.

Let everyone stand in a ring as before, with $t$ equal to 4 and no other cost of learning. Someone who knows both pays an extra cost $k$, averaged over each collaboration. The benefit is that no collaboration needs translation, and whenever the other person can use the new structure, there is also the extra 1 that the new structure brings.

Look at the place where new and old meet. The person at the edge has a neighbor on one side who uses the new structure and one on the other side who uses the old.

:::: {.table #tbl-bilingual title="What pays best for the person at the edge and for the next one outside"}
| Choice | Average for the person at the edge | Average for the next one outside, once the person at the edge knows both |
|---|---|---|
| Only the old | $-2$ | $0$ |
| Only the new | $-1$ | $-1$ |
| Both | $0.5 - k$ | $0.5 - k$ |
::::

When $k$ is less than 1.5, it pays best for the person at the edge to learn both. Now look at the next one outside. The neighbor on one side knows both and the neighbor on the other uses the old, so no collaboration needs translation. Only when $k$ is less than 0.5 is it worthwhile for this person to learn both too.

So when $k$ is between 0.5 and 1.5, the new structure reaches the first person who knows both and goes no further. Those inside do not have to go back, those outside do not have to follow, and the situation is stable from then on. When $k$ is less than 0.5, everyone first learns both, the old one is no longer of use, and in the end all use only the new one. When $k$ is greater than 1.5, nobody wants to learn both, the person at the edge can only change over completely, and the new structure spreads all the way after all. [model]

Immorlica and coauthors found this phenomenon in 2007. Their model is slightly different and the conclusion is the same: when everyone stands in a line, the old technology can hold off a better new one only if the cost of using both falls in a middle range. With a higher or a lower cost it cannot. When the new technology is at least twice as good as the old one, no cost holds it off [@immorlica2007]. [theorem]

This explains a common situation. In every field a few people know the new language used elsewhere and translate the results from there. Their colleagues are grateful, and have all the less need to learn it themselves. [judgment] These people reduce the harm of the standstill, and they also make it last longer. It was said above that cheap translation lets two structures exist side by side for a long time. Here is another way in which that comes about.

## Where things settle in the long run, and how long it takes {#sec-lk-selection}

The questions so far were about how long it takes a new structure to spread. Another question can be asked: given enough time, in which structure do people mostly end up?

First the situation. There are several structures that can express the same things and differ only in how convenient they are to write in. So far people switched one at a time. Here the whole group is treated as a unit. The group uses one of the structures for a while and now and then changes to another. The greater the cost of changing, the smaller the chance of it. To make the numbers simple, let the chance fall to one tenth for every extra unit of cost. When there are several structures to change to, each of them comes to mind with the same chance.

**Two structures.** Changing from A to B costs 2, and changing from B to A costs 1. So at each step the chance of a change from A to B is 1%, and from B to A it is 10%. By the calculation in @sec-ba-chance, in the long run ten parts of the time out of eleven are spent in A.

Now add 3 to the cost in both directions, which makes them 5 and 4. Both chances fall to one thousandth of what they were. Their ratio has not changed, so it is still ten parts out of eleven in A. What changes is the waiting. Leaving B used to take 10 steps on average, and now it takes 10,000.

Where things settle in the long run depends on the **difference** between the costs in the two directions. How long it takes depends on how large the costs **themselves** are. These are two different things.

**Many structures.** Mountains can help to picture this. To go from one valley to another one has to cross a pass. The difference between the effort of going and the effort of coming back depends only on the heights of the two valleys, and the height of the pass has no influence on it. Suppose the costs between structures are like this too: every structure has a “height”, and the cost of going minus the cost of coming back is exactly the difference between the two heights. Then the time spent in each structure in the long run is settled entirely by its height. For every extra unit of height the time falls to one tenth. Which structure was used first, and how hard it is to change, affect only how long it takes. [theorem]

```{figure}
//| figure: valleys
//| label: fig-valleys
//| fig-cap: "Two structures as two valleys. Raising the pass leaves the long-run shares of time in the two as they are, and multiplies the time it takes to leave. The shares change only when the difference between the two heights changes. The larger the circle, the longer the time spent there; the share is written below it. The numbers are computed; the derivation is in Appendix F."
```

What could the “height” of a structure be? This book makes a simple assumption: the cost of changing is “how much more has to be said to put things in the new way, given that they are already put in the old way”. This is the shortest description of the one given the other, as in @sec-ba-growth. Kolmogorov and Levin proved that for costs of this kind the difference between going and coming back is, up to a small error, exactly the difference between the two shortest descriptions [@zvonkinlevin1970]. [theorem] So the height is the length of the structure’s own description. When the lengths of the descriptions differ enough, the structure where most time is spent is the one with the shortest description. [model]

People who study how languages evolve have reached a similar conclusion. Assume that each generation picks a language at random, and that a language is more likely to be picked the more certain the learners are of it. Then what remains in the long run is settled only by what the learners preferred beforehand, and has nothing to do with which language was spoken first [@griffiths2007]. [model]

This conclusion sounds reassuring: wherever one starts, simplicity wins in the end. It is unreliable in four places.

**It counts only how much has to be said, and not how much time it takes.** Real translation is often cheap in one direction and expensive in the other. Compiling a finished program into machine instructions takes a moment. Recovering a program that people can read from machine instructions takes a great deal of work. Turning traditional Chinese characters into simplified ones can almost be done by looking them up one by one. In the other direction one simplified character may stand for two traditional ones, and only the context tells which. Cryptography is built on this asymmetry. If, with computing time limited, the difference between going and coming back were still always equal to the difference between the lengths of the descriptions, then functions that are easy to compute forward and hard to compute backward would not exist [@longpre1995]. [theorem]

The “height” is then no longer the length of the description. Suppose for example that A is shorter to write and B is longer, that changing from A to B costs 1, and that changing from B to A costs 5. In the long run 99.99% of the time is spent in B, the longer one. [model] A structure that is cheap to change to and expensive to change back from can last for a long time without being simple.

**Sometimes there is no “height” at all.** With three structures or more, the costs can be like a one-way street that runs in a circle. Take A, B and C. From A to B, from B to C and from C to A the cost is 1, and in each opposite direction it is 2. Going round one way is cheap and going round the other way is expensive, and no set of heights can produce such costs. At first each of the three has a third of the time. Now add 2 to the cost between A and B, in both directions and nowhere else, and A takes up 88%. The same change made among three structures that do have heights does not alter the shares at all. [model] So when there is no height, how hard each single path is affects where things settle in the end.

**It rests on two assumptions: every other structure comes to mind with the same chance; and the greater the cost, the smaller the chance of changing, which shrinks by the same rule everywhere.** Bergin and Lipman proved that if the chance of an accidental change may vary arbitrarily with the situation, then any situation that is stable without accidents can be the one selected in the long run [@bergin1996]. [theorem] So the inference cannot be turned around: that a structure has lasted long does not show that it is simple.

**The “long run” may be too long.** In @fig-waiting, 40 people who all deal with one another have to wait 250 million rounds. No field of study has that much time. What would be selected in the long run has almost nothing to do with what one generation gets to see.

The last point matters most for this book. In models of this kind, as long as accidents keep happening, nothing stays the same forever. So to say that a structure is locked in, one always has to say for how long: the wait before leaving it is far longer than people can wait. The next section gives three conditions for lock-in, and the condition that people have not switched refers to this stretch of time. The question of @sec-waysout is how to shorten the wait.

## Three conditions for lock-in {#sec-lk-conditions}

A **standstill**, in this book, means that a field has not adopted a new structure for a long time. The word describes what is seen and says nothing about the cause: something may have been in the way, or the old methods may simply have been good. A single problem that has long gone without an answer is not a standstill in this sense, because much may be changing elsewhere in the same field. Getting past a standstill means that a new structure has been adopted.

**Lock-in** is one kind of standstill. To call a standstill lock-in, this book requires three conditions to hold together:

1. there really is a better structure;
2. people know of it, and know that it is better;
3. switching together would still be worth it after the costs that cannot be avoided are subtracted, and yet the switch has not come.

The phrase “costs that cannot be avoided” in the third condition needs some explanation. The costs that hold people back are of two kinds.

One kind cannot be avoided under any arrangement, such as the hundred-odd hours of retraining, or the years it takes to rewrite a textbook. The other kind is created by the existing arrangements. Others have not switched yet, so I have to translate. The examination accepts only one notation, so using another counts as a wrong answer. The license agreement does not allow transfer, so I cannot get the material. Agree on a day, change a rule or sign an agreement, and the second kind of cost is gone.

The model above contains both kinds. If everyone switches together, the cost of translation disappears, and only the cost of learning is left. If the cost of learning, spread over all the uses, is smaller than the benefit of the new structure, then switching together is worth it for everyone. A person who switches first has to pay the cost of translation, and as long as it is larger than what is left of the benefit, still loses. This is the most typical form of lock-in: switching together pays, and switching alone does not. The section on the cost of learning gave an example with only 5 uses. That is not lock-in. Each use carries 2 for learning and brings a benefit of only 1, so switching together is not worth it either. Staying put is right. [model]

If any one of the three conditions is missing, the situation is a different one:

| Which one is missing | What the situation really is |
|---|---|
| There is nothing better | The old structure is still good enough |
| There is something better, but nobody knows of it | It has not been discovered yet, which is the subject of @sec-limits and @sec-tools |
| It is known to be better, but switching together is not worth it | Staying put is reasonable |

There is an existing source for the three conditions. The economists Liebowitz and Margolis distinguished three kinds of “path dependence”, that is, three ways in which earlier choices affect later results [@liebowitz1995]. The first says only that history has an influence, and does not say that the result is bad. In the second, it becomes known only afterwards that there was a better choice at the time. In the third, there is or was a better arrangement that was also feasible, and it was not reached. Lock-in in this book corresponds to the third. Liebowitz and Margolis held at the time that no convincing instance had yet been found in market activity. [Chapter 25](https://changkun.de/consensus-theories/en/organization/25-revisable.html) of *Consensus* also uses the word “lock-in”, for a practice adopted first becoming harder and harder to replace. Its use of the word is wider than the one here, and does not require that there be a better choice.

By these three conditions, all that can be said of Sweden in 1955 is that the case is disputed. Most people voted against. They may not have thought that driving on the right was better, or they may have thought that it was not worth the cost, and the sources used in this chapter cannot tell the two apart. The data from after the change did not settle the dispute either: accidents fell at first, and by 1969 they were back at the level from before the change. [record] The benefit of agreeing with the neighboring countries, however, does not show in the accident figures. If it is this hard for a country that changes its side of the road, it can only be harder to judge whether it is worth it for a field to change its structure.

## Measuring stagnation {#sec-lk-measuring}

Can data show that a field is slowing down, without relying on impressions? In recent years there have been three approaches. The first row of the table uses a correlation: 1 means that the ranks in the two years are exactly the same, and 0 means that they are unrelated.

| What is looked at | What the data say | What to be careful about |
|---|---|---|
| How fast the most cited papers change | When a field grows from 1,000 papers a year to 100,000, the correlation between the ranks of its 50 most cited papers in two successive years rises from 0.25 to 0.74, as estimated from 90 million papers [@chu2021] | The authors’ explanation is that there are too many papers for readers to keep up with, so they cite the ones they know. The authors also state that other causes cannot be ruled out |
| How many people the same progress takes | The density of transistors on a chip doubles about every two years. Keeping up this pace today takes more than 18 times as many researchers as in the early 1970s [@bloom2020] | This says that progress has become more expensive. Progress itself has not stopped |
| Whether new papers can replace old ones | It happens less and less often that later work cites only the new paper and no longer cites the old papers it was based on [@park2023] | Holst and coauthors hold that part of the measured decline is an artifact of the data, because the database contains a number of papers whose references were not recorded [@holst2026]. The original authors replied in the same issue that they still find a clear decline with the critics’ data and method [@park2026reply] |

The first row says that the larger a field is, the harder it is for the papers at the top to be displaced. The third approach is still being debated. [record]

The three approaches share a weakness: the numbers alone do not give the cause. One possibility is that people are being held inside the old structure. Another is that the easy problems in the old structure have been solved, and the ones left are hard by nature. In both cases classic papers are hard to replace, and progress becomes more and more expensive. To tell the two apart takes another way of looking.

This difference was noticed long ago. Bury, writing the history of the idea of progress in 1920, already said that when knowledge stops growing, the reason need not be that everything there is to know is known. It may also be that the means of research have been used up, for example because instruments have reached their limits [@bury1920]. [record] He did not say how to tell the two cases apart.

## After an obstacle is lowered: held back or used up {#sec-lk-barrier}

The method is to find a moment at which an obstacle was suddenly lowered, and to see what happened afterwards.

| After the obstacle is lowered | The more likely case |
|---|---|
| New people come, they use new methods, and the methods spread | There were other ways to go, and the old obstacle held people back |
| The same people do more, in the same way as before | There is still work to do in the old structure, and it was only too expensive before |
| Almost nothing changes | The old structure is still good enough; or a better one has not appeared yet; or a different obstacle is in the way |

The third row has three explanations, so “no change” does not show much. The first row carries the most weight, but it too answers only half of the question: people really had been held back. Whether this was lock-in depends on a further question, namely which kind of cost had held them back. If it was a cost that could not be avoided and that later happened to become cheaper, then staying put had been reasonable. Only if it was a mere arrangement, which would have cost little to remove, may staying put have been lock-in. [judgment]

Comparing the time before and after a change that came from outside is a common method in the social sciences, called a natural experiment. The two studies below each had a question of their own. One studied the effect of making materials openly available, and the other the influence of star scientists on their fields. Looking at whether new research appears once an obstacle is removed has long been done in economics. For example, Galasso and Schankerman compared US patents before and after they were ruled invalid. Later patents citing these patents increased by half on average. The increase appeared only in computers, electronics and medical devices, and drugs, chemistry and mechanical engineering showed no clear change [@galasso2015]. [record] The same obstacle was removed, and some fields responded while others did not. Using this comparison to tell “held back” from “used up” is this book’s own use of it.

**Mice.** People who study cancer and genes often use genetically modified mice. In the 1990s the patents on two kinds of these mice were controlled by DuPont. Users had to sign a license agreement and report on their progress every year. They could not freely pass the mice on to colleagues, and if a product came of the work later, they had to share the revenue. Researchers were very unhappy with this, and held that it interfered with their choice of topics. In 1998 and 1999 the US National Institutes of Health reached two agreements with DuPont, one after the other, and from then on it was much easier for academic researchers to use the two kinds of mice. One of them had already been available from another source, so for it the change was smaller. The rules for two further kinds of mice did not change, which makes them suitable for comparison.

Murray and coauthors [@murray2016] collected 2,171 papers that introduced mice of various kinds, 130 of them about the two kinds affected by the agreements, and looked at who cited them later. The last author of a paper is usually the head of the laboratory. If this person had not cited a given paper before, they count as a new researcher for that paper. New keywords are counted in the same way. Relative to the mice used for comparison, citations from new researchers rose by 38% after the agreements. Citations from existing researchers rose by 13%, a difference so small that it may be mere chance, which statistics calls not significant. Citations with new keywords rose by 26%, and those with old keywords did not rise. [record] These figures come from the authors’ working paper of 2009 [@murray2009]. The conclusions of the paper formally published in 2016 point in the same direction. The increase came mainly from new people and new topics, which fits the first row of the table. What had held them back was a license agreement, and two negotiations removed it, so this example comes very close to lock-in. There is one more thing to reckon with: if patents become weaker, will people make fewer inventions of this kind later? The authors’ result is that there was no decrease. But this concerns only these two kinds of mice in academic research, and cannot be extended to all patents.

**The deaths of star scientists.** Azoulay and coauthors studied 452 life scientists who died at the height of their careers [@azoulay2019]. Compared with other fields in a similar situation, papers published in the field by their collaborators fell by about 21% after their deaths, and papers by others rose by 8.6% on average. After five years the increase was already enough to make up for the decrease. The additional papers were more often highly cited, and their authors were more often people who had not been in the field before. These papers still worked on the original problems of the field, but the literature they cited was mostly newer and from other fields. The total number of papers by these people did not increase, however. They came to this field and did less on their original topics. The direction of research changed, and the total amount did not. [record]

The authors hold that this result makes Planck’s remark somewhat more credible. But most of the newcomers came from other fields, and few of them were just starting out in research. What is at work here looks like the question of who can get in, and does not look like age. Of the 452 stars, only 3 sat on committees that approve funding in the five years before their deaths, and another 3 were journal editors, so it is unlikely that they personally kept outsiders out. The authors also found that where few of a star’s collaborators held power of this kind, more outsiders seemed to come in. This difference is not always statistically significant, though, and it does not establish a cause. So what is certain here is that something was in the way. What exactly held people back is still unclear.

Both studies support a weaker claim: some local standstills are not due to the problems being used up. [judgment] They also have limits in common. New authors, new topics and new sources of literature are not the same as a change of structure in the sense of this book. Both studies concern only the life sciences.

With this method, the criteria have to be written down before looking at the results, and they have to cover at least five things: which obstacle was lowered; whether it was lowered by a cause from outside; what has to be seen before a new structure counts as having spread; how many years to wait; and what to compare with. If they are not written down first, every standstill can be called lock-in and every change can be called an escape from it, and no result could show that the judgment was wrong. The examples in this chapter were all chosen after their results were known, and do not meet this requirement. They can only illustrate the method, and do not count as a test of it.

## Two disputed examples: the QWERTY keyboard and calculus in Britain {#sec-lk-disputed}

**The keyboard.** The letters at the upper left of an English keyboard are QWERTY, and the layout is named after them. The popular story is that another layout, Dvorak, is much faster, but everyone has learned QWERTY and nobody can get rid of it. A paper by the economic historian David made it a famous example of lock-in [@david1985].

Start with the first condition: is Dvorak better? The source often cited is a US Navy report of 1944. In it, 14 typists retrained on Dvorak, and their speed rose from 32 words a minute to 56. Another 18 went on practicing QWERTY, and rose from 29 words to 37. Liebowitz and Margolis [@liebowitz1990] found the original report. It does not say how the two groups were chosen, so there is no telling whether they are comparable, and the results of the two groups were not calculated in the same way. In Strong’s experiment, mentioned above, the ten people who learned Dvorak went on practicing after they had recovered their original speed, and ten others who used QWERTY began to practice at the same time. It was the first group that improved more slowly. So the first condition has not been shown to hold.

Next, what happened after the obstacle was lowered? Around the time of the Second World War, typewriter makers would convert a machine to Dvorak for only a small fee. On computers the layout is just a setting, and changing it costs nothing. The obstacle of the machine was lowered twice, and QWERTY is still what one usually sees. This belongs to the third row of the table. For skilled typists, the obstacle that remains is the hundred-odd hours of retraining. This is a cost that cannot be avoided, and staying put is very likely reasonable. Beginners have no such loss, so why do they learn QWERTY too? It may be because textbooks and shared keyboards are all of this kind, or it may be because learning it is no disadvantage. The experiments above all used people who could already type, and cannot answer this. [judgment]

**Calculus in Britain.** Newton wrote a dot over a letter for a rate of change, and Leibniz wrote dy/dx. The common story is that the British held on to Newton’s dots and therefore fell behind continental Europe.

Cambridge did change quickly. In 1816 several young people translated a French calculus textbook into English. In 1817 one of them, Peacock, was an examiner in the mathematics examination and used dy/dx in his questions, while the other examiner of that year still used the dots. Someone wrote in a letter at the time that Cambridge was very dissatisfied with this examination paper, because it tested only skill in analysis and not applications. Peacock was an examiner again in 1819. He put in many applied problems, and persuaded his fellow examiner to use dy/dx as well. The examiners of 1820 and 1821 did the same, and after that the dots appeared in the examination only occasionally [@rouseball1889; @mactutorpeacock]. [record] Once the examination changed, the new notation spread within a few years. This looks like the first row, and what stood in the way was only an arrangement.

The evidence in this example is weaker than for the mice and the star scientists, however. The people who changed the examination were the people who favored the new notation, so the obstacle was not lowered by a cause from outside. Between the dots and dy/dx, most formulas can be translated line by line, and the notation itself was probably not the main obstacle either. The historian of mathematics Rouse Ball said as early as 1889 that there was nothing much wrong with the dot notation, and that what hindered people was being allowed to use nothing else [@rouseball1889]. As for “falling behind”, the historian of science Guicciardini disagrees with the account of British mathematics in the 18th century as one long decline. He points out that reform began decades before Cambridge changed its examination, and not only in Cambridge [@guicciardini1989]. So what can be said is that the Cambridge examination once kept a notation out, and that when the examination changed, the notation came in. The evidence is not enough to conclude from this that the whole of British mathematics was locked in. [judgment]

## Bourbaki and category theory {#sec-lk-bourbaki}

As described in the preface, Bourbaki wrote the *Elements of Mathematics* from the 1930s on, and gave “structure” a rigorous definition by means of sets. Corry holds that this definition was hardly ever put to use in the series. Category theory appeared in the 1940s, and what it looks at is the maps between objects. The earlier chapters explained that it handles some problems much more conveniently than Bourbaki’s “structure”. The *Elements of Mathematics* never adopted it.

This is an unusually good example, because the group had an internal newsletter, and there is a record of every congress. The historians Corry and Krömer have read some of these records, and the account below is based on their papers [@corry1992; @kromer2006]. Homological algebra, which appears in the table, is a branch of mathematics that studies shapes and equations by algebraic methods. Many of the early applications of category theory were there. [record]

| Time | What the records show |
|---|---|
| Summer 1955 | Members read a manuscript by Grothendieck on homological algebra, written in terms of categories, and responded with enthusiasm |
| Summer 1956 | The congress held that categories were very important and decided to write a separate chapter on them. At the same time it sent the finished chapter on “structure” to the printer with only small changes, on the grounds that much work had gone into it and that publication should not be delayed any longer |
| 1957 | The congress discussed a draft of the chapter on categories, and held that its point of view seemed incompatible with “structure”. Without a very weighty reason, Bourbaki was not willing to give up “structure” |
| 1959 | Categories had never had a suitable foundation in set theory, because “all sets” taken together are too large to be treated as a set again. Grothendieck proposed dividing sets into layers, with enough in each layer to carry out the usual operations. Everyone present except Cartan was in favor. The record says that writing could now begin |
| 1961 | Grothendieck had already left. The newsletter carried an article by a member that criticized Bourbaki: far from walking at the head of this movement, it had not even kept up with the tail. The congress that followed said that it was not yet known whether, when or how to write about categories |
| 1964 | A member, Samuel, wrote a first draft of 70 pages, which was never published |

First, the three conditions. On the first, whether categories are better depends on where they are used. For homological algebra, Corry holds that they are: after the book by Cartan and Eilenberg came out in 1956, this way of writing was widely adopted because it was simple. The member Dieudonné, however, said in 1982 that even homological algebra could do entirely without categories, and that the fields that really had a use for them were outside the plan of the *Elements of Mathematics*. Corry finds this explanation very strange, because Bourbaki’s own *Commutative Algebra* had acknowledged the advantages of using categories. The second condition is half supported: the record of 1956 states that categories are very important, and the record of 1957 says that they seem incompatible with “structure”. The third is disputed as well: Corry holds that adopting categories would very likely have meant rewriting several chapters, and this is a cost that cannot be avoided. So by a strict standard it cannot be asserted that the series was locked in.

Next, what happened after the obstacle was lowered? In 1959, in the eyes of those present, the obstacle in the foundations of set theory had been removed, and still the book was not written. Several obstacles remained: the conflict with the concept of “structure”, the chapters already written, and the opposition of Weil, one of the founding members. In his abstract, Krömer counts the problem of foundations, the conflict with “structure” and Weil’s opposition all as decisive causes. In his introduction he says that personal reasons seem to have played the decisive part. He also states that there is little direct evidence about Weil’s attitude. Weil did not attend the congresses of 1955 and 1959, and did attend the one of 1957. This agrees with Krömer’s view, but does not amount to a proof. Judging by what happened after 1959, the problem of foundations does not look like the main obstacle. [judgment]

The reason given for printing in 1956 also deserves a second look: much work had already gone into the chapter. The member Dixmier was against printing it at the time, and later told Krömer that he considered the theory of “structure” to be of no use. His veto was withdrawn only at the last moment. By the model above, work already spent should not count. But a finished chapter that can be published at once is a future benefit, and should count. From this record alone, there is no telling which of the two was at work.

Last, consider what the same people did elsewhere. Cartan, Eilenberg and Grothendieck all took part in the work of Bourbaki. In their own books and papers they used categories freely, and did not have to wait for Bourbaki to agree. The *Elements of Mathematics* required one language throughout, its later chapters depended on the earlier ones, and every chapter had to be discussed and approved by the group. A book of one’s own has no such restrictions.

So the view of this book is that the series stood still, and the people who took part in writing it did not. [judgment] Later, works on categories came out elsewhere, one after another. Krömer holds that by then a chapter from Bourbaki would have been out of date. From that time on, staying put was perhaps a reasonable choice again.

## Six examples compared {#sec-lk-compared}

The table below looks at the six examples of this chapter with the same three conditions.

| Example | Is there something better? | Do people know? | Is switching together worth it? | What can be said |
|---|---|---|---|---|
| Sweden in 1955 | Disputed | Disputed | Disputed | Nobody could switch alone; whether it was lock-in is disputed |
| The two kinds of mice | There were new topics to work on | Probably, since there were protests at the time | Very likely, since the obstacle was only an agreement | Closest to lock-in |
| The fields of star scientists | The newcomers’ papers were cited more often | Unclear | Unclear | Something had held people back |
| QWERTY | Not shown | Not shown | Probably not for skilled typists, unclear for beginners | Not shown to be lock-in |
| The notation at Cambridge | Disputed | Those who favored it knew | Very likely, since changing the questions was enough | The examination kept it out; the evidence is weaker |
| Bourbaki | Disputed, with more support for homological algebra | They knew it was important, and also held that it seemed incompatible with “structure” | Disputed | The series stood still; whether it was lock-in is disputed |

Of the six examples, not one meets the three conditions without dispute. What is certain is a weaker point. Obstacles do keep new methods out, and these obstacles all have boundaries: what they closed off was two kinds of mice, the field of one star scientist, one examination, one series of books. Outside the boundary there were often others who used another method. The examples were selected, and it cannot be concluded from them that all standstills are like this. When the book speaks later of “getting past a standstill”, it likewise does not assume in advance that what was there before was lock-in. [judgment]

## Limits of this chapter {#sec-lk-limits}

The people in the model are all alike and all calculate exactly, and the cost of translation is the same for both sides. Real academic life is not like this. The numbers in @fig-waiting serve only to compare two patterns of dealings, and cannot be used to estimate how many years a discipline has to wait.

The cost of translation is what matters most in the model, yet none of the studies cited in this chapter measured it directly. The keyboard example is a reminder that it has to be looked at separately from the cost of learning. If many fields were found in which translation and learning had both become cheap, and people still went just as long without switching, the explanation in this chapter would be wrong.

The third condition is almost always disputed. It requires those who claim “lock-in” to make three things clear: how large the benefit of switching together is, which costs cannot be avoided, and which are only arrangements. If this cannot be made clear, all one can say is “standstill”.

Some standstills did come to an end. How did they end?

## Side topic: Deriving the adoption threshold and the waiting time {#sec-lk-derivation}

**The standard model.** Two people each choose the old structure or the new one. If they choose the same, each gets $v$. If they choose differently, each gets 0. Whoever chooses the new structure gets an additional $\varepsilon$, with $0 < \varepsilon < v$. When the share of the others who choose the new structure is $p$, choosing the new one yields $pv + \varepsilon$ and choosing the old one yields $(1-p)v$. The former is larger when $p > 1/2 - \varepsilon/(2v)$.

**Adding translation.** When the choices differ, the two can still work together after paying the cost of translation $t$, and each gets $v - t$, where $0 < t \le v$. Choosing the new one yields $v - (1-p)t + \varepsilon$ and choosing the old one yields $v - pt$. When one is subtracted from the other, $v$ cancels, and the condition becomes

$$
p > \frac{1}{2} - \frac{\varepsilon}{2t}
$$

So it is $t$ that counts, and how important it is to work together does not affect the threshold. When translation is impossible, take $t = v$, which gives back the standard model. On the road, $v$ includes the benefit of not having an accident, so it is far larger than $\varepsilon$. When $t < \varepsilon$, the right-hand side is below zero, and one should always switch. The main text takes $\varepsilon = 1$.

The cost $c$ in @sec-co-rate is the cost of translating one result, and $t$ here is the cost of translation each time two people work together. Both fall when translation becomes cheaper, but they need not be the same number.

**Adding the cost of learning.** Learning the new structure costs $K$, and it is then used $T$ times, each use mattering equally. The net benefit of each use changes from $\varepsilon$ to $\varepsilon - K/T$, and the condition becomes

$$
p > \frac{1}{2} - \frac{\varepsilon - K/T}{2t}
$$

When $K/T > \varepsilon$, the threshold is above one half, and the smaller $t$ is, the higher the threshold. If a future use counts only $\beta$ times as much as the one before it, with $0 < \beta < 1$, then the sum of the first $T$ terms of $1 + \beta + \beta^2 + \cdots$ takes the place of $T$.

**Switching together pays, switching alone does not.** When everyone switches, nobody has to translate, and each person gains $\varepsilon - K/T$ per use. When only one person switches, the change for that person is $\varepsilon - K/T - t$ per use. If the former is above zero and the latter below zero, this is the most typical lock-in described in the main text. It requires $0 < \varepsilon - K/T < t$.

**A circle that can keep the new structure going.** A share $q$ of a person’s dealings is inside the circle, and everyone in the circle has switched. If nobody outside switches, the share this person sees is $q$. If $q$ is above the threshold, this person will not go back.

**The waiting time.** At each step one person, chosen at random, reconsiders. With probability $1-\delta$ this person chooses what pays better at that moment, and with probability $\delta$ picks either of the two at random. With $N$ people, $N$ steps make one round. When everyone deals with everyone, the situation depends only on the number of people who have switched. This number goes up or down by at most one at each step, and the mean waiting time can be computed exactly. Write $p^*$ for the threshold. When $N$ is large, the mean number of rounds to wait grows roughly like $\exp(N D)$, where

$$
D = p^* \ln\frac{p^*}{\delta/2} + (1 - p^*) \ln\frac{1 - p^*}{1 - \delta/2}
$$

This requires $p^* > \delta/2$. Putting in $p^* = 0.375$ and $\delta = 0.1$ gives $D \approx 0.494$, so every 8 additional people make the waiting time about 52 times as long. With few people the factor is somewhat smaller, and in the figure it is 34 to 46. When the number of people grows from 640 to 648, the computed factor is 51.7.

In a ring, when one person happens to switch first, both neighbors of that person see a share of 1/2. When $p^* < 1/2$, a neighbor who reconsiders tends to follow, and the first person, on reconsidering, tends to go back. Each of the three is equally likely to be the first to reconsider, so in about two cases out of three a neighbor follows first. Once two people side by side have switched, each of them has at least one neighbor who also uses the new structure. The share they see is not below 1/2, and they tend to stay. The people just beyond them see 1/2 as well and tend to join, so the stretch grows on both sides. The more people there are, the more places there are where someone may try first, so a larger number of people hardly slows it down. When $p^* > 1/2$, the people at the ends of the stretch tend to go back, and it shrinks.

**The long-run result.** Economists have proved that in models of this kind, when accidental trials are very rare, the group almost always rests in one and the same choice in the long run, namely the one with a threshold below one half [@young1993; @kandori1993]. So without the cost of learning, the new structure is selected in the long run. Once the cost of learning has raised the threshold above one half, it is the old structure that is selected in the long run. [model] In @sec-lk-selection a whole circle changes together, and the “cost” there already sums up these individual choices.

## Side topic: Restoring the conditions may not restore the state {#sec-lk-hysteresis}

Lake Veluwe in the Netherlands used to be clear, and water plants grew on more than half of its bottom. In the 1960s more and more nutrients flowed into the lake, the water turned cloudy, and the plants disappeared over large areas. By the summer of 1969 there was already more than 0.20 milligrams of phosphorus per liter, and after that the plants were gone completely. Later the inflow was reduced. When the phosphorus fell below 0.20 milligrams, the plants did not come back. Only after it had fallen below 0.10 milligrams did they grow again, around 1990 [@ibelings2007]. [record] With the same nutrients, whether the lake is clear or cloudy depends on what it has been through. This is called **hysteresis** [@scheffer2001].

The model in the text has hysteresis as well. Let the extra benefit of the new structure in each use be $\varepsilon$, and let it change slowly with the conditions. $t$ is still 4.

- When everyone uses the old one, it pays for one person to change alone only if $\varepsilon$ is greater than 4.
- When everyone uses the new one, it pays for one person to go back alone only if $\varepsilon$ is less than $-4$, that is, if the new structure has become much worse.
- Between $-4$ and 4 both states can last. Which one it is depends on the side from which it was reached.

So if $\varepsilon$ rises from 1 to 5 and then falls back to 1, the conditions are exactly the same as before, but the state has changed from old to new. [model] This shows that a temporary push can have a lasting result. It shows the opposite as well. A temporary shock, such as a war or a loss of funding, can also make a good structure disappear, and it does not come back by itself when the conditions are restored.

In general, then, does the face of a system change greatly when the conditions change slightly? Mathematicians call it **structural stability** when a small disturbance leaves the overall picture as it is. “Structural” here has nothing to do with the three things of this book. The dimension mentioned below is roughly the number of quantities that change at the same time. On a closed surface such as the sphere, any system that changes continuously in time can be made structurally stable by a small alteration. Peixoto proved this in 1962 [@peixoto1962]. People hoped that the same would hold in higher dimensions. In 1966 Smale gave a counterexample: from dimension four on, some systems are not stable, and whatever small alteration is made, the result is still not stable [@smale1966]. Later counterexamples were found in dimension three as well [@pughpeixoto2008]. [theorem]

So the statement that “a small alteration is enough to make it stable” is guaranteed only when very few quantities change. In a real field of study many quantities change at the same time. One cannot infer from the small models of this chapter that a field changes only slightly when its conditions change slightly. [judgment]
