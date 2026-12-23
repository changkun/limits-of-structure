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
