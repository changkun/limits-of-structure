---
status: done
synopsis: Back to the question of the preface, a look at three kinds of contrary facts, and the same question put to artificial intelligence.
---
# Conclusion: Why Knowledge Has Not Locked In {#sec-conclusion}

The preface asked this. Every field has a structure of its own, the structure limits what people can see, and the longer they stay in it the harder it is to leave. Why has human knowledge not come to rest in some one structure?

An answer is now possible, but the question has to be stated more exactly first.

## Narrowing the question {#sec-cl-question}

“Has not come to rest” is about the whole. Local standstills are not rare. Bourbaki’s books discussed category theory from 1956 on and still had not adopted it in 1980. @sec-lockin also has the examinations at Cambridge, which for many years accepted only one notation.

There are also data showing that progress in some fields is getting more expensive. To keep up the same progress in computer chips, for example, takes more than 18 times as many researchers today as in the early 1970s. As @sec-lockin discussed, slowing down can have several causes. One is that the easy things have been done, another is that people are held back, and from the outside the two cannot be told apart. This book cannot say that nothing is wrong with knowledge today. It can only say that so far no lock-in of the whole has been seen.

One more concession is needed. Lock-in in the strict sense has three conditions: there is a better structure, people know it is better, and changing together would pay, and yet they have not changed. On examination, none of the six examples meets all three conditions beyond dispute. So “knowledge has not locked in” is true in part because lock-in is hard to prove in the first place.

## The answer {#sec-cl-answer}

The answer of this book is: **No force guarantees that knowledge will not stall. There is more than one way past a standstill, and for knowledge as a whole to lock in, all of these ways would have to fail everywhere at once.** So far this has not been seen. The answer agrees with the examples in the book, but the examples were chosen, so they do not count as proof. [judgment]

For changes of structure, the book has drawn four ways from its examples:

| Way | What it rests on | How reliable it is |
|---|---|---|
| Small steps | The model gives a condition: translation between neighboring steps must be cheap; asm.js is a complete example | The condition is clear, the examples are few |
| New structures inside old ones | The model of non-Euclidean geometry is a mathematical fact; how far it convinced people at the time is a question for the sources | The mathematics is certain, the history is interpretation |
| Signals from outside | The orbit of Mercury; signals are also misread, as with Vulcan | The examples are reliable, how common they are is unknown |
| Several structures side by side | The results of the models depend on their settings; homological algebra and early modern Europe are examples, the second disputed | The weakest, and perhaps the most important |

None of the four requires that somebody see through the structure they are in. People do not have to step outside before they can change anything. They only have to do something that pays locally, under conditions that let local changes join up. [judgment]

## Three kinds of contrary facts {#sec-cl-counter}

An answer that can explain any fact whatever is no answer. This one would fail in three cases.

**First kind: a field got past a standstill, and none of the four ways was used.** There are such cases, and some are in this book. Cambridge took up the new notation because an examiner changed the questions. The two kinds of mice count only as half a case: after the agreements new people and new topics came, and whether a structure changed cannot be said yet. There is also a related situation: the problem of stellar parallax was solved by better instruments. So the four ways are not all there is. At least two more have to be added, removing an arrangement that people made, and changing tools. When further examples come up, one has to write down before the outcome is known which kind they belong to. Otherwise this answer can explain anything.

**Second kind: translation and learning have both become cheap, and people still do not change.** @sec-waysout discussed feet and meters. That case does not overturn the answer yet, because replacing machine tools, parts and habits is not cheap. But it is a reminder that these costs are useless as an explanation if they can be interpreted freely afterwards. A serious test has to measure them in advance. This book has not done so, but there is one place worth watching: translation between several proof assistants is getting cheap. Suppose that in a few years another assistant is also easy to learn and really is better to use. If users still change no more than they did before, then the explanation of standstills in @sec-lockin is wrong.

**Third kind: fields with several structures side by side do not get past standstills more easily than fields with only one.** The book has found no data that test this directly. The simulations in @sec-waysout show that disagreement is sometimes useful and sometimes only slows everyone down. Of the four ways, this one needs research most.

## When knowledge would really lock in {#sec-cl-when}

It is more useful to turn the question around. What would it take to bring knowledge to a real stop? By the analysis of this book, at least six things would have to happen at once:

- everyone uses the same structure, or different structures cannot be translated into one another;
- signals from outside do not get in, or are all treated as error once they do;
- the old structure does not allow anything to be made in it that it did not provide for;
- every change has to be made in one step, and at every stage in between those who go first lose by it;
- tools stop improving, and what could not be seen before can never be seen;
- the arrangements that hold people back, such as license agreements and examination rules, cannot be removed by anyone.

In history, one or two of these have often held locally, for example when an examination system accepts only one notation. All six have never yet held at once for the knowledge of the whole world. This is not because some law forbids it. In the past there were very practical reasons why it could not happen: people were too far apart, they did not share a language, and nobody could make everyone use the same thing.

Today people are more closely connected and more often use the same tools, so these reasons may be getting weaker. [judgment]

## What about artificial intelligence {#sec-cl-ai}

Today’s artificial intelligence programs can write programs, write papers and prove theorems. Will they bring knowledge to rest in some one structure?

### A different question first

The usual question is whether artificial intelligence can see its own limits and step out of its own structure. Some people cite Gödel’s theorem to say that it cannot, because machines are formal systems and people are not. As @sec-limits discussed, this argument does not hold.

The book gives another reason to put the question aside: people do not get past standstills by seeing through their own structures either. Since people do not need to, there is no reason to demand it of machines first. The question to ask is about the same four ways, and how many of them machines can take.

### The first three ways

Consider first how far machines can go inside a given structure. On November 20, 2026, the mathematician Alpöge published a proof of the Riemann hypothesis, which he said he had found together with the artificial intelligence model Claude [@alpoge2026]. The hypothesis had waited for 167 years. The proof is written in Lean and has more than 17 million lines. Lean is a proof assistant. It checks every step of the reasoning, whoever wrote it. The next day the two organizations that maintain Lean and its mathematical library jointly stated that the problem had been stated correctly and that the proof was correct [@leanrh2026]. [record] A preliminary analysis looked at 58 steps of it and found that each uses at least one method published long before [@askianakis2026]. This analysis covers only a part and has not been peer reviewed, so whether the proof contains a new structure is still open.

One reason why machines have come so far here is that there is a reliable check: the program points out at once any step that breaks the rules. But a checking program never says that the rules themselves should be changed. The first three ways are about precisely that, how the rules get replaced.

**Splitting a large step into small ones.** The proof above is divided into more than 170,000 files, and each file can be checked separately [@sutherland2026]. This is division of labor inside one structure. The small steps of @sec-waysout lead to a new structure through structures in between, and the book has found no example of a machine doing that.

**Signals from outside.** A signal can come from a laboratory. In 2020 researchers had a program pick possible antibiotics from more than a hundred million molecules. They tested 23 of them, and 8 inhibited bacteria [@stokes2020]. [record] The experiment here tests single molecules. It does not yet test a theory.

**New structures inside old ones.** There have been experiments on a small scale. A system called DreamCoder starts from a few basic operations and solves problems. It puts pieces that recur in its solutions into its own vocabulary, and then uses the new vocabulary on harder problems. When it worked on formulas of physics, it made by itself a general way to write “inversely proportional to the square of the distance” [@ellis2021]. [record] But people decided which problems to solve, where to start and what counts as good, and what it made were building blocks that people had long known.

The present facts show, then, only that machines can go extremely far inside a given structure. There is no reliable example yet of a machine judging by itself that a structure is not enough and changing it. [judgment]

### The fourth way

The real cause for concern is the fourth way.

Different people have different teachers, different languages and different luck, so there is always someone using another structure. Artificial intelligence models resemble one another. A study compared more than 350 language models. On one of its leaderboards, when two models both gave a wrong answer, they gave the same wrong answer 60% of the time, and the larger the models, the stronger the effect [@kim2025]. [record]

The author of this book ran an experiment in which 36 models wrote programs freely, without any goal, 755 runs in all [@goallessagents]. With one of the prompts, two models wrote the same program all five times, the “Game of Life”, and a model from another company wrote it four times out of five. No run extended a program that already existed. [record] Most settings were run only five times, and not all models behaved this way, so the figures show only a tendency: models from different companies sometimes come back to the same subject.

If more and more research is done with their help, will the topics people choose and the concepts they use grow more and more alike? A study from early 2026 gives a hint. Its authors analyzed more than 41 million papers in the natural sciences. Authors who use artificial intelligence have more papers and more citations. But for equal numbers of papers, the topics of those that use it cover a range that is 4.63% smaller, and later papers that cite the same paper cite one another 22% less [@hao2026]. [record] The authors say that this is a correlation, and that it is not fully certain that artificial intelligence is the cause. The same paper also has a result that points the other way: for a single paper that uses artificial intelligence, the papers citing it cover a range that is 3.46% larger on average. Another study points the other way too: authors who use language models read and cite a more diverse literature [@kusumegi2025].

The two results can both be true. Each person sees more widely, and all of them together look at more similar places. It is good for each and narrows the range of the whole. In @sec-lockin, switching alone does not pay and switching together does. Here it is the other way around. What the two cases have in common is that everyone chooses reasonably and the result for the whole may still not be good. [judgment]

### When translation gets cheaper

Artificial intelligence also makes translation cheap. By the formula of @sec-lockin, this lowers the threshold for adopting a new structure under two conditions: the benefit of the new structure has to be larger than the cost of learning spread over each use, and this benefit must not shrink along with the cost of translation. The second condition need not hold. The easier it is to use results from elsewhere, the less reason there is to move there.

Where machines can check the result, cheaper translation can already be seen. In the spring of 2026 a graduate textbook of mathematics with more than five hundred pages was rewritten in Lean within a week, at an estimated cost of about 100,000 dollars, which the authors consider close to the price of having experts do it [@gloeckle2026]. [record] But cheap translation is not always accurate. In another test, programs translated the statements of problems between several proof assistants. For one set translated into Lean, almost all passed Lean’s check, and only 60% were confirmed by a program to have kept their meaning [@itpeval2026]. [record]

Whether translation between disciplines has become cheaper too, no data were found. One effect reduces the number of structures and the other makes translation cheap. Which of them is larger, nobody knows at present. [judgment]

### A proof is not yet understanding

The proof of the Riemann hypothesis also raises a new problem.

It has been checked, and people have not yet read it through with full understanding. Alpöge himself wrote that when he published the proof he had not yet mastered all the mathematics around it [@alpoge2026]. The Clay Mathematics Institute, which set the Millennium Prizes, called it a moment of great historical significance, and added that the way from the announcement to a rigorous human understanding will be hard [@clay2026]. [record]

In the terms of this book, what is missing is a translation: from the form that machines can check into a form that people can use. Writing things in a form that machines can check has become cheap. Reading and understanding them is still expensive.

As @sec-inheritance says, what can be handed down is often the part that others can take away and use by itself. A proof that only machines have checked tells people that a sentence is true, and that is already worth a great deal. But whether it contains new building blocks that can be used elsewhere will be known only when someone has fully understood it. If many future results are obtained in this way, knowledge will divide into two parts, one that people can use and one that they only know to be right. Translation between the two will be the new bottleneck. [judgment]

### What can be done

Some advice follows from the preceding chapters, and it can be acted on now.

- Keep several different models, textbooks and tools, even when one of them is the best at the moment.
- Put the effort that is saved into translation: make the results of different disciplines easier to use for one another, and rewrite the results of machines into something people can use.
- Let programs meet things they cannot predict: experiments, the field, people who disagree with them.
- When judging a piece of research, look beyond the number of citations and ask whether it has brought building blocks that others can use again and again. [judgment]

## Questions still open {#sec-cl-open}

The book leaves several questions, and each could be worked on seriously.

**How can the cost of translation be measured?** The book uses it many times and has given no way to measure it. The length of a proof can be measured, and so can the time it takes to learn a new language. How to compare the two is still unclear.

**Can the different limits be told apart in advance?** Has a stalled field reached its end, does it lack tools, or is it held back? The present methods can mostly tell only after the obstacle has gone.

**Do structures that work in segments really survive more easily?** @sec-in-limits explains how to test this. Nobody has done it yet.

**How many structures are enough?** With too few, knowledge locks in. With too many, people no longer understand one another. The models give no general number.

## Back to Bourbaki {#sec-cl-bourbaki}

Bourbaki wanted to build one unified structure for all of mathematics. In the end their books never adopted category theory, and mathematics went on.

The story is often told as a failure. In the view of this book it is more like a normal ending. They put the mathematics of their time into excellent order, and that order had a limit. What lay beyond the limit was written in another language by other people, several of whom were members themselves. And some of the words and signs they made are still in general use.

Every structure has things that cannot be seen from it. Another structure shows some of them and hides others. That is why it is worth keeping several structures at the same time, and keeping them translatable into one another.
