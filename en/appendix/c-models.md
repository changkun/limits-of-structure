---
status: done
synopsis: The assumptions, methods and parameters of each model in the book, and the results with other parameters.
---
# Appendix C: The Models {#sec-models}

The models in this book are all small. They are there to explain a point, and are not used to predict. Their assumptions and methods are set out here so that readers can compute them again. The programs that compute the numbers in the figures are in the source code of the book.

## The phases of Venus {.unnumbered}

Used in @fig-venus. The orbits are circles, the Earth is at the origin, and the distance to the Sun is 1. In the systems of Tycho and Copernicus, Venus circles the Sun with a radius of 0.723. In Ptolemy’s system, Venus moves on a small circle whose center always lies on the line from the Earth to the Sun, and the ratio of the radii of the two circles is taken as 43⅙ to 60. The Sun is placed a little beyond the farthest point that the small circle can reach. Let the angle between the Sun and the Earth, as seen from Venus, be $i$. The lit part is then a share $(1 + \cos i)/2$ of the disk.

Ptolemy’s Venus is never more than half lit, and this does not depend on the particular radii. More than half is lit if and only if $i$ is less than 90°, which means that Venus is outside the circle whose diameter is the line from the Earth to the Sun. As long as the Sun is outside the small circle, the whole of the small circle lies inside that other circle.

## Preserving a skill {.unnumbered}

Used in @sec-to-loss. The form follows Henrich’s model [@henrich2004], and the parameters are illustrative. The level each person learns equals the best level of the previous generation minus 1, plus a random number. The random number follows a Gumbel distribution with scale 0.4. Its mean is about 0.23, so on average a person is 0.77 below the best of the previous generation. The best of $N$ people changes in each generation, on average, by
$$
0.4\,(\gamma + \ln N) - 1, \qquad \gamma \approx 0.577 .
$$
This equals zero at $N = e^{1/0.4 - \gamma} \approx 6.8$.

## The adoption threshold and the waiting time {.unnumbered}

Used in @fig-threshold and @fig-waiting. For the derivation, see @sec-lk-derivation.

When everyone deals with everyone, the situation is determined by the number $k$ of people who have switched. At each step one person, chosen at random, picks what pays better at that moment with probability $1 - \delta$, and either of the two at random with probability $\delta$. Since $k$ changes by at most 1 at each step, the distribution of the number of steps needed to reach “nine in ten have switched” can be computed step by step. The figure gives the median and the range of the middle 80%, and $N$ steps count as one round. The ring is simulated, 400 times for each number of people.

| Number of people | Everyone deals with everyone, median number of rounds | Each deals only with the two beside them, median number of rounds |
|---|---|---|
| 8 | 84 | 8 |
| 16 | 2,869 | 8 |
| 24 | about 120,000 | 9 |
| 32 | about 5.34 million | 9 |
| 40 | about 250 million | 9 |

The parameters are $t = 4$ and $\delta = 0.1$, with no cost of learning.

## In several steps {.unnumbered}

Used in @fig-steps. The total benefit is 1, and when the change is made in one step the cost of translation is $t$. When it is divided into $m$ steps, each step has a benefit of $1/m$, and the cost of translation between two neighboring steps is $t\,m^{-a}$. Put into the formula for the threshold, this gives each step the threshold
$$
\frac{1}{2} - \frac{m^{a-1}}{2t} .
$$

When $a = 1$, the cost shrinks in proportion, the threshold does not depend on $m$, and the total waiting time is $m$ times the original one. When $a > 1$, the threshold falls as $m$ grows. The case “translation shrinks faster” in the figure takes $a = 2$. There are no data on which to base the size of $a$. It expresses how compatible two neighboring steps are.

| Steps | $a = 1$, total rounds | $a = 2$, total rounds | $a = 2$, threshold of each step |
|---|---|---|---|
| 1 | about 120,000 | about 120,000 | 37.5% |
| 2 | about 239,000 | about 477 | 25% |
| 3 | about 359,000 | about 22 | 12.5% |
| 4 | about 478,000 | about 13 | 0 |
| 5 | about 598,000 | about 13 | below 0 |

This assumes that a step begins only after the one before it is entirely finished. The total number of rounds is the sum of the medians of the steps.

## Three changes {.unnumbered}

Used in @sec-wo-steps. In each generation, each change appears with probability $r = 0.01$. When all three have to appear at the same time, the mean wait is $1/r^3$, or 1 million generations. When they come one at a time, in each generation the process moves one step forward with probability $r$ and one step back with probability $r$. Getting through all three steps from the start then takes $6/r$ on average, or 600 generations.

## The rate of discovery {.unnumbered}

See @sec-co-rate. The model assumes that the results of the two sides do not overlap, that every result has the same value, and that translating one result has a fixed cost. If the two sides often find the same results, the difference is smaller.

## The two watchmakers {.unnumbered}

Used in @fig-watchmakers. Whenever a part is added, there is an interruption with probability $p$. If it comes, the unit being worked on falls apart and has to be started again. To put together $n$ parts in one unbroken run takes on average
$$
\frac{(1-p)^{-n} - 1}{p}
$$
steps. For 1,000 parts in a single run, with $p = 0.01$, this is about 2.32 million. If the parts are first put together into units of 10, the units then 10 at a time into larger units, and these finally into a watch, there are 111 assemblies in all, each of 10 items, which comes to about 1,174 steps. This assumes that a unit does not fall apart once it is finished, and the step that is interrupted is counted as well.

## People who know both {.unnumbered}

Used in @tbl-bilingual. Everyone stands in a ring, deals with the two neighbors, and gets the average benefit. Each use of the new structure brings an extra 1, and when two people have no structure in common, each side pays $t = 4$. Whoever uses both pays an extra $k$ each time, needs no translation with anyone, and gets 1 when the other person can use the new structure.

At the start three neighbors use the new structure and the rest use the old, and people take turns to choose what pays best at the moment. For 40 people the computed results are these. With $k = 0.2$ and $0.4$, everyone changes to the new structure. With $k = 0.6$, $1$ and $1.4$, the new structure stops between two people who use both and spreads no further. With $k = 1.6$ and $3$, everyone changes to the new structure again. The boundaries are exactly the 0.5 and 1.5 worked out in the text.

## Two valleys {.unnumbered}

Used in @fig-valleys; for the derivation in the general case, see @sec-pf-longrun. B is $h$ units higher than A, and the pass is $m$ units higher than A, with $m \ge h$. At each step the probability of changing from A to B is $10^{-m}$, and from B to A it is $10^{-(m-h)}$. The long-run share of time in A is $1/(1 + 10^{-h})$, which does not depend on $m$. Leaving A takes $10^{m}$ steps on average, and leaving B takes $10^{m-h}$.

When changing from A to B costs 1 and changing from B to A costs 5, the share of time in B is $1/(1 + 10^{-4})$, about 99.99%.

The example of three structures joined into a one-way street: at each step one of the other two is picked with equal chances, and the cost decides whether the change is made. The long-run shares are found by solving linear equations.

| Added to the cost between A and B, both ways | One-way street: A, B, C | Heights 0, 0.5 and 1: A, B, C |
|---|---|---|
| 0 | 33%, 33%, 33% | 71%, 22%, 7% |
| 1 | 76%, 9%, 15% | 71%, 22%, 7% |
| 2 | 88%, 2%, 10% | 71%, 22%, 7% |

## Passing on from generation to generation {.unnumbered}

Used in @fig-passing; for the derivation, see @sec-pf-passing. Each person tells the “yes” or “no” they have heard to $b$ people, and each time it is misheard with probability $\varepsilon$. The figure shows the probability of being right when one guesses by what the majority of generation $k$ says, with ties counted as one half. It is computed exactly from the distribution of the number of people in generation $k$ who are right. No simulation is used.

| $b$ | $\varepsilon$ | $b(1-2\varepsilon)^2$ | Generation 3 | Generation 6 | Generation 9 |
|---|---|---|---|---|---|
| 1 | 10% | 0.64 | 75.6% | 63.1% | 56.7% |
| 2 | 5% | 1.62 | 94.1% | 93.7% | 93.6% |
| 2 | 25% | 0.50 | 62.0% | 54.1% | 51.4% |
| 3 | 15% | 1.47 | 86.9% | 84.1% | 83.3% |
| 3 | 30% | 0.48 | 61.1% | 53.5% | 51.2% |

When there is an original to compare with: each generation has only one person, who copies the original directly with probability $c$ and the last generation with probability $1 - c$, and every copy is wrong with probability $\varepsilon$. Write $\theta = 1 - 2\varepsilon$, and write $x$ for “the probability of being right minus the probability of being wrong”. In each generation $x$ becomes $\theta(c + (1-c)x)$. It starts at 1, falls from generation to generation, and tends to
$$
x = \frac{\theta c}{1 - \theta(1 - c)},
$$
so the probability of being right tends to $(1 + x)/2$. With the $\varepsilon = 1\%$ and $c = 10\%$ of the text, this gives 91.5%. When $c$ is greater than 0, $x$ is always greater than 0, and there is no threshold any more.

## The chance of a general standstill {.unnumbered}

Used in @sec-cl-answer. There are $n$ fields, and each has a chance $q$ of being at a standstill. With probability $\rho$ one common cause settles the fate of all fields, so that they stall together or not at all. With probability $1 - \rho$ each is independent. The chance that all are at a standstill is
$$
\rho q + (1 - \rho) q^n \ge \rho q .
$$
This is the formula used in reliability engineering to estimate failures from a common cause [@mosleh1989], on the assumption that when the common cause strikes, everything fails. The text takes $q = 0.5$ and $n = 20$. With $\rho = 0$ this is $0.5^{20}$, about 0.95 in a million. With $\rho = 0.1$ it is about 5%.

The conclusion uses another simple formula. If $n$ errors have the same size and any two of them have correlation $r$, the error of their average equals that of the average of
$$
\frac{n}{1 + (n-1)\,r}
$$
errors that have nothing to do with one another [@kalton2005]. For large $n$ this tends to $1/r$. With $r = 0.1$ and $n = 100$ it is 9.2.
