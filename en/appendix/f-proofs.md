---
status: done
synopsis: The derivations that the text gives only in outline, written out in full.
---
# Appendix F: Derivations {#sec-proofs}

Several conclusions that carry the book’s answer are given only in outline in the text. Here the derivations are written out in full, for readers who want to check each step. All the groundwork needed is in @sec-basics. Where a theorem is simply quoted, its source is given.

## The three cases of an extension {#sec-pf-extensions}

Used in @sec-li-extensions. Let the old theory $T$ be written in the vocabulary $L$. Let the new theory $T'$ contain all the axioms of $T$, in the vocabulary $L$ together with one new relation word $P$. Both are first-order theories with equality, and both are consistent.

To say that $P$ can be defined in $T'$ by old words means that there is a formula $\varphi(x)$, written in $L$ only, such that $T'$ proves: for every $x$, $P(x)$ holds exactly when $\varphi(x)$ does.

**Theorem.** Exactly one of the following three cases holds.

1. There is a sentence written in $L$ that $T'$ proves and $T$ does not.
2. There is no such sentence, and $P$ can be defined in $T'$ by old words. Then $T'$ and “$T$ with this definition added” imply each other.
3. There is no such sentence, and $P$ cannot be defined in $T'$ by old words. Then $T'$ has two models with the same elements, in which every word of $L$ also refers to the same thing, and $P$ does not.

::: {.proof}
That the three cases exclude each other and leave nothing out can be seen from the way they are written. What has to be proved is the second half of the second case and of the third.

**The second case.** Let the definition be $D$: for every $x$, $P(x)$ holds exactly when $\varphi(x)$ does. That $T'$ implies $T$ and $D$ is given. For the other direction, take any axiom $\theta$ of $T'$ and replace $P$ in it by $\varphi$ throughout. The result, $\theta^*$, uses old words only. $T'$ proves $\theta$ and $D$, so it proves $\theta^*$. By assumption $T$ proves everything in old words that $T'$ proves, so $T$ proves $\theta^*$. By $D$, $\theta^*$ can be turned back into $\theta$. So $T$ with $D$ proves $\theta$.

**The third case.** Suppose there are no two such models. That is, whenever the old part is the same, $P$ also refers to the same thing. Beth’s theorem says that $P$ can then be defined by old words, which contradicts the assumption.
:::

If what is added is an operation or a name, the conclusion is the same, except that the definition needs one thing more: $T$ must prove that such an object exists and that there is only one. This sentence uses old words only, so in the second case $T$ could prove it already. If several words are added at once, the conclusion is again the same; in the proof it is enough to copy all the new words together.

The theorem is put together from standard ones. The second case comes from the general treatment of definitions [@sepdefinitions], and the third is Beth’s theorem. It has three limits.

- The third case says only that there are two such models. Some old models may allow only one $P$, and some may allow none at all.
- It covers only the adding of words over the same elements. Adding a new kind of thing, such as “classes” beside sets, needs a wider notion of “definition” [@barrett2016].
- It holds for first-order theories only. In second-order logic Beth’s theorem fails [@sepdefinitions].

## Two consequences of the interpolation theorem {#sec-pf-interface}

The next two results both come from the interpolation theorem that Craig proved in 1957 [@craig1957]. It says: if a sentence $\alpha$ implies a sentence $\beta$, then there is a sentence $\gamma$, written only in words that $\alpha$ and $\beta$ share, such that $\alpha$ implies $\gamma$ and $\gamma$ implies $\beta$. Words of logic, such as “equals”, “and” and “for every”, always count as shared.

**A conflict can always be stated in shared words**, used in @sec-in-interface. Let $T_1$ and $T_2$ each be consistent, and let them contradict each other when put together. Then there is a sentence $\gamma$, written in shared words only, such that $T_1$ proves $\gamma$ and $T_2$ proves “not $\gamma$”.

::: {.proof}
A proof that derives the contradiction has finite length, so it uses only finitely many axioms of $T_1$ and finitely many axioms of $T_2$. Join the former with “and” into $\alpha$, and the latter into $\delta$. Together $\alpha$ and $\delta$ are contradictory, which means that $\alpha$ implies “not $\delta$”. Take the interpolant $\gamma$, which uses only words shared by both sides. $T_1$ proves $\gamma$. Since $\gamma$ implies “not $\delta$”, $\delta$ in turn implies “not $\gamma$”, so $T_2$ proves “not $\gamma$”.
:::

**Beth’s theorem**, used in the last section. If $P$ always refers to the same thing whenever the old part is the same, then $P$ can be defined by old words.

::: {.proof}
Take another new word $P'$ and replace $P$ by $P'$ throughout $T'(P)$, which gives $T'(P')$. Add a new name $c$ as well. The assumption means that $T'(P)$, $T'(P')$ and $P(c)$ together imply $P'(c)$. This step uses the completeness theorem.

The proof uses only finitely many axioms. Join them into $\sigma(P)$ and $\sigma(P')$. Then “$\sigma(P)$ and $P(c)$” implies “if $\sigma(P')$, then $P'(c)$”. The first half uses only old words, $P$ and $c$. The second half uses only old words, $P'$ and $c$. What they share is the old words and $c$. Take the interpolant $\varphi(c)$.

From the first half, $T'(P)$ proves: if $P(c)$, then $\varphi(c)$. From the second half, with $P'$ renamed to $P$, $T'(P)$ proves: if $\varphi(c)$, then $P(c)$. Since $c$ is arbitrary, $\varphi$ is the definition we are looking for.
:::

## Four theorems on the diagonal {#sec-pf-diagonal}

Used in @sec-li-diagonal, which proves: if every way of filling in one whole row is already some row of the table, then every way of changing the contents of the cells leaves something unchanged. The proof in fact uses only one way of filling in a row, $g(y) = \alpha(f(y, y))$. So it can be said more exactly: **as soon as the row $g$ is in the table, $\alpha$ leaves something unchanged.** Below, the contents of the cells are “yes” and “no”, and $\alpha$ swaps the two. It leaves nothing unchanged, so $g$ is not in the table. Writing these theorems as one and the same table follows Lawvere’s paper and Yanofsky’s survey [@lawvere1969; @yanofsky2003].

- **Cantor.** Suppose the subsets of the natural numbers can be put in a list, and let $f(x, y)$ say whether $y$ is in subset number $x$. The subset that corresponds to $g$ consists of all $y$ that are not in subset number $y$. It is a subset of the natural numbers and yet is not in the list, a contradiction.
- **Russell.** Rows and columns are both sets, and $f(x, y)$ says whether $y$ is an element of $x$. What $g$ says is “$y$ is not an element of itself”. It is none of the rows. That is, there is no set whose elements are exactly the sets that do not contain themselves.
- **Turing.** Let $f(x, y)$ say whether program $x$ stops on input $y$. Suppose a program can decide this. Then one can write a program that, on input $y$, stops if $g(y)$ is “yes” and runs forever if it is “no”. The row that corresponds to this program is exactly $g$, a contradiction.
- **Tarski.** The rows are sentences with one blank, and $f(x, y)$ says whether sentence number $x$ is true once the number $y$ is put in its blank. Suppose “true” can be written in this language. Then “sentence number $y$, with $y$ put in its blank, is not true” can be written too. It is a sentence with a blank, and its row is exactly $g$, a contradiction.

**Gödel’s first theorem** can be obtained in a weaker form from Tarski’s row. Take a system whose axioms can be checked by a program and which proves only true statements about the natural numbers. “Sentence number $x$ can be proved” can be written in the language that talks about numbers, and “sentence number $x$ is true” cannot. So the two mark out different ranges. Everything that can be proved is true, so there must be a true sentence that cannot be proved. Its negation is false, so that cannot be proved either. The full form, which assumes only that the system is consistent, needs Rosser’s method [@rosser1936].

## Löb’s theorem {#sec-pf-lob}

Used in @sec-ba-self and @sec-wo-supersystem. Write $\Box\varphi$ for the sentence “$\varphi$ has a proof”, and $\vdash \varphi$ for “this system proves $\varphi$”. The former is a sentence inside the system. The latter is our description of the system. The sign $\to$ is read “if … then …”, and $\leftrightarrow$ is read “exactly when”. Let the axioms and rules of the system be such that a program can check them, and let the system contain Peano arithmetic, that is, the basic rules for addition and multiplication together with mathematical induction. Then there are four facts:

1. If $\vdash \varphi$, then $\vdash \Box\varphi$;
2. $\vdash \Box(\varphi \to \psi) \to (\Box\varphi \to \Box\psi)$;
3. $\vdash \Box\varphi \to \Box\Box\varphi$;
4. For any $\varphi$ there is a sentence $\psi$ such that $\vdash \psi \leftrightarrow (\Box\psi \to \varphi)$. It says “if I have a proof, then $\varphi$”, and it is made by the diagonal method.

**Theorem.** If $\vdash \Box\varphi \to \varphi$, then $\vdash \varphi$.

::: {.proof}
Take the $\psi$ of fact 4.

1. $\vdash \psi \to (\Box\psi \to \varphi)$, one half of fact 4.
2. $\vdash \Box\psi \to \Box(\Box\psi \to \varphi)$, from the line above and facts 1 and 2.
3. $\vdash \Box\psi \to (\Box\Box\psi \to \Box\varphi)$, from the line above and fact 2.
4. $\vdash \Box\psi \to \Box\varphi$, from the line above and fact 3.
5. $\vdash \Box\psi \to \varphi$, from the line above and the assumption $\vdash \Box\varphi \to \varphi$.
6. $\vdash \psi$, from the line above and the other half of fact 4.
7. $\vdash \Box\psi$, from the line above and fact 1.
8. $\vdash \varphi$, from lines 5 and 7.
:::

## Programs that can correct themselves {#sec-pf-revising}

Used in @sec-li-revising. A program that is allowed to change its answers can be written as a computable $g(x, t)$: its answer to question $x$ at time $t$, with 1 for “yes” and 0 for “no”. For each $x$ the answer no longer changes from some time on. The set of all $x$ for which the final answer is “yes” is called the set that $g$ reaches.

::: {.proof title="Reasons for the conclusions"}
**It goes further.** The small program in the text reaches the set of “programs that stop”. Suppose there were a set of axioms that a program can check, that proves nothing false, and that proves of every program that does not stop that it does not. Then to decide whether a program stops, it would be enough to do two things at once: run it, and search through all proofs for one of “it does not stop”. One of the two must succeed. So stopping could be decided, a contradiction.

**It does not reach everything.** Suppose $g$ reaches the numbers of all true sentences about the natural numbers. Since $g$ is computable, “$g(x, t) = 1$” can be written in the language that talks about numbers. Then “$x$ is true” can be written as “there is a $t$ such that for every $s$ not less than $t$, $g(x, s) = 1$”. This contradicts Tarski’s theorem.

**It cannot answer everything and never be wrong.** Let a theory $T$ contain Peano arithmetic and be free of contradiction, and let its theorems be exactly the set that $g$ reaches. Suppose $T$ contains every true statement of the form “for every number, some property that can be checked directly holds”. By the diagonal method, make a sentence $\rho$ such that Peano arithmetic proves: $\rho$ holds exactly when “from some time on, $g$ always answers ‘no’ to $\rho$”.

If $\rho$ is not in $T$, then from some time $s$ on, $g$ always answers “no” to it. “At every time from $s$ on, the answer is ‘no’” is true, and it has just the form described above, so it is in $T$. It implies $\rho$, so $\rho$ is in $T$, a contradiction. If $\rho$ is in $T$, then from some time on $g$ always answers “yes”. That statement is in $T$ as well, and it implies “not $\rho$”, so $T$ contradicts itself, which is also impossible. So $T$ leaves out some true statement of this kind [@jeroslow1975].

**It does not know whether it has arrived.** Suppose a program could compute, for every $x$, a time $m(x)$ after which $g(x, t)$ no longer changes. Then $g(x, m(x))$ would be the final answer. It can be computed directly, so the set that $g$ reaches could be decided. For the small program in the text this is impossible.
:::

## Arrows determine an object {#sec-pf-yoneda}

Used in @sec-st-category. Write $\mathcal{C}(X, A)$ for all the arrows from $X$ to $A$. For every $X$ let there be a one-to-one correspondence $\alpha_X : \mathcal{C}(X, A) \to \mathcal{C}(X, B)$, compatible with joining arrows. Write $f \circ h$ for doing $h$ first and then $f$. Compatible means that for all $h : X' \to X$ and $f : X \to A$, $\alpha_{X'}(f \circ h) = \alpha_X(f) \circ h$.

**Theorem.** $A$ and $B$ are isomorphic.

::: {.proof}
Write $1_A$ for “do nothing” on $A$. Let $u = \alpha_A(1_A)$, which is an arrow from $A$ to $B$. For any $f : X \to A$ we have $f = 1_A \circ f$, and compatibility gives $\alpha_X(f) = u \circ f$. So the whole correspondence is determined by the single arrow $u$. This is the core of the Yoneda lemma.

Since $\alpha_B$ is a one-to-one correspondence, there is a $v : B \to A$ with $\alpha_B(v) = 1_B$, that is, $u \circ v = 1_B$. On the other hand, $\alpha_A(v \circ u) = u \circ v \circ u = u = \alpha_A(1_A)$. Since $\alpha_A$ is a one-to-one correspondence, $v \circ u = 1_A$. Going there and back with $u$ and $v$ returns to the starting point in both directions.
:::

## Long-run shares {#sec-pf-longrun}

Used in @sec-lk-selection. Let there be $n$ structures. At each step, starting from the present structure $i$, pick another structure $j$ with equal chances, then change to it with probability $e^{-\beta c(i, j)}$, and otherwise stay. Here $c(i, j) > 0$ is the cost of changing, and $\beta > 0$ says how sensitive people are to cost.

**Theorem.** If there are numbers $V(1), \ldots, V(n)$ such that any two structures satisfy
$$
c(i, j) - c(j, i) = V(j) - V(i),
$$ {#eq-pf-potential}
then the long-run share of time spent in $i$ is proportional to $e^{-\beta V(i)}$ and does not depend on the rest of the costs.

::: {.proof}
Write $w(i) = e^{-\beta V(i)}$. By @eq-pf-potential, $V(i) + c(i, j) = V(j) + c(j, i)$, so
$$
w(i)\, e^{-\beta c(i, j)} = w(j)\, e^{-\beta c(j, i)} .
$$
Multiply both sides by the equal chance of picking the other one. This says that when things are distributed in the proportions of $w$, as many change from $i$ to $j$ at each step as from $j$ to $i$. So this distribution no longer changes. Every structure can be reached from every other, so there is only one stable distribution, and the long-run shares are given by it.
:::

When does a $V$ that satisfies @eq-pf-potential exist? Exactly when, around every closed loop, the total cost one way equals the total cost the other way. This is Kolmogorov’s criterion [@kelly1979]. When it fails, the long-run shares can still be computed exactly, by the Markov chain tree theorem, and the result depends on every one of the costs. A Markov chain is the kind of random process described in @sec-ba-chance.

## Agreement in pairs and agreement as a whole {#sec-pf-acyclic}

Used in @sec-in-cycles. Each segment is a table whose columns are a few things and whose rows are the allowed combinations. Every table has at least one row. Two tables **agree** if, on the columns they share, exactly the same combinations appear on both sides. Several tables **fit together** if there is one large table with all the columns such that looking only at the columns of any one segment gives exactly the table of that segment.

**With a cycle, they may fail to fit together.** Take three things A, B and C, each with the value 0 or 1. Three tables cover A and B, B and C, and C and A, and each allows only “the two differ”, that is, 01 and 10. Any two tables share one column, and in that column both sides show 0 and 1, so they agree. But three things that all differ from one another cannot have only two values, so there is no large table.

**Without a cycle, they always fit together.** To say that a set of tables has no cycle is to say that they can be put in an order such that, for each new table, the columns it shares with all the earlier tables together all lie in a single one of them.

::: {.proof}
Add the tables one at a time. Let the earlier tables already be joined into a large table $M$. Let the new table be $R$, let $S$ be the columns it shares with the earlier ones, and let all of $S$ lie in an earlier table $Q$.

Join each row of $M$ to each row of $R$ that is the same on $S$, making longer rows, and call the result $M'$. Two things have to be checked. Every row of $M$ can be joined: its contents on $S$ appear in $Q$, and $Q$ and $R$ agree, so they appear in $R$ too. Every row of $R$ can be joined as well: its contents on $S$ appear in $Q$, and therefore in $M$. So looking only at the earlier columns of $M'$ gives $M$, and looking only at the columns of the new table gives $R$.
:::

Conversely, whenever there is a cycle, tables can be made that agree in pairs and do not fit together [@beeri1983]. For probabilities, Vorob′ev proved the same conclusion in 1962 [@vorobev1962]; the condition is the same one in both cases [@atserias2023].

## How many people are enough {#sec-pf-passing}

Used in @sec-in-passing. The first person knows a “yes” or “no” answer, written $+1$ or $-1$. Each person passes it to $b$ people, and each time it is passed on wrongly with probability $\varepsilon < 1/2$, independently of the other times. Write $\theta = 1 - 2\varepsilon$ and $r = b\,\theta^2$.

**Theorem.** If $r > 1$, then however many generations lie between, there is a way of guessing the first answer from the answers of generation $k$ whose chance of being right exceeds one half by a positive number that does not depend on $k$.

::: {.proof}
Generation $k$ has $b^k$ people. Add up their answers and call the sum $S$. Each passing multiplies the average by $\theta$, so when the first answer is $+1$ the average of $S$ is $m = b^k \theta^k$, and when it is $-1$ the average is $-m$.

Now the average of $S^2$. If two people first meet a common ancestor $j$ generations up, the average of the product of their answers is $\theta^{2j}$. For any one person there are $(b-1)b^{j-1}$ such others, and for $j = 0$ there is only the person themselves. So
$$
\mathrm{E}\,S^2 = b^k \Bigl( 1 + \bigl(1 - \tfrac1b\bigr) \sum_{j=1}^{k} r^j \Bigr), \qquad m^2 = b^k r^k .
$$
Here $\mathrm{E}\,S^2$ is the average of $S^2$. When $r > 1$, $\mathrm{E}\,S^2 / m^2$ is at most $C = \bigl(1 - \tfrac1b\bigr)\tfrac{r}{r-1}$, which does not depend on $k$. Let $p(s)$ and $q(s)$ be the probabilities that $S$ equals $s$ when the first answer is $+1$ and when it is $-1$. The best way of guessing is to choose the side with the larger probability. It is right with a chance of $\tfrac12 + \tfrac12 D$, where $D = \tfrac12 \sum_s |p(s) - q(s)|$. By the Cauchy inequality,
$$
\begin{aligned}
2m &= \sum_s s\,\bigl(p(s) - q(s)\bigr) \\
&\le \sqrt{\sum_s s^2\,|p(s) - q(s)|}\;\sqrt{\sum_s |p(s) - q(s)|} \\
&\le \sqrt{2\,\mathrm{E}\,S^2}\;\sqrt{2D} .
\end{aligned}
$$
So $D \ge m^2 / \mathrm{E}\,S^2 \ge 1/C$, and the chance of guessing right is at least $\tfrac12 + \tfrac{1}{2C}$.
:::

Conversely, as long as $\varepsilon > 0$, when $r \le 1$, the more generations lie between, the closer the chance of guessing right comes to one half, whatever way of guessing is used. This half is much harder; see the papers by Bleher and coauthors and by Evans and coauthors [@bleher1995; @evans2000].
