---
status: done
synopsis: The theorems used in the text, with their conditions and sources.
---
# Appendix B: The Theorems, Stated Exactly {#sec-theorems}

The text gives only the general sense. The conditions are written out here, chapter by chapter. Except for the one marked “worked out for this book”, each theorem comes with its source only, or with a reason in a sentence or two. The few with a complete proof are in [Appendix F](@@ROOT@@en/appendix/f-proofs.html).

## Chapter 0 {.unnumbered}

**The completeness theorem.** In first-order logic a sentence $\varphi$ can be proved from a set of sentences $T$ if and only if $\varphi$ is true in every model of $T$ [@godel1930]. Gödel proved the case in which the vocabulary has countably many words. The general case was proved by Maltsev and by Henkin.

**The second incompleteness theorem.** Let $F$ be consistent, with axioms that can be listed mechanically, and let it contain Peano arithmetic. Write “$F$ is consistent” as a sentence of arithmetic in the usual way. Then $F$ cannot prove it [@godel1931]. “In the usual way” cannot be dropped: written in an unnatural way, it can be proved in $F$.

**Löb’s theorem.** Let $F$ be as above, and let $\Box\varphi$ be the usual way of writing “$\varphi$ has a proof in $F$”. If $F$ proves $\Box\varphi \to \varphi$, then $F$ proves $\varphi$ [@lob1955].

**Arithmetic with addition only.** For the first-order theory of the natural numbers with addition only, a program can decide of every sentence whether it is true [@presburger1929].

**Preservation and definability.** Let $T$ be a first-order theory, let $P$ be one of its relation words, and let the other words make up $L$. The following two are equivalent. $T$ proves that one of finitely many $L$ formulas defines $P$. In every model of $T$, every automorphism that preserves $L$ preserves $P$ [@svenonius1959]. For a single infinite model the latter is not enough.

## Chapter 1 {.unnumbered}

**Groups of four elements.** If a group has $n$ elements, every element $g$ satisfies $g^n = 1$. The proof in the text uses that the order can be exchanged, which is commutativity. All groups of four elements have it. The general case follows from Lagrange’s theorem, which does not need commutativity.

**Definable relations in finite structures.** Let $M$ be a structure with only finitely many elements. A relation on $M$ can be defined by a first-order formula if and only if every automorphism of $M$ preserves it. The reason: in a finite structure, if two sequences of elements satisfy the same formulas, there is an automorphism that turns one into the other.

**Arrows determine an object.** Let $\mathcal{C}$ be a category in which the arrows between any two objects form a set. If for every object $X$ there is a one-to-one correspondence $\mathcal{C}(X, A) \cong \mathcal{C}(X, B)$, and these correspondences are compatible with joining arrows, then $A$ and $B$ are isomorphic. This is a corollary of the Yoneda lemma; see Mac Lane’s textbook [@maclane1998]. The condition “compatible” cannot be dropped: if only the numbers of arrows are equal everywhere, it does not follow that the objects are isomorphic.

## Chapter 2 {.unnumbered}

**How the levels of equivalence are related.** For first-order theories, definitional equivalence implies Morita equivalence, and Morita equivalence implies categorical equivalence. Neither converse holds [@barrett2016]. Logical equivalence implies definitional equivalence, and the converse fails, as “less than” and “at most” show. The third level uses a logic that can have several kinds of objects. Categorical equivalence here means that the categories of models and elementary embeddings of the two theories are equivalent.

**The two rows of switches.** The language of the first theory has the one-place predicates $p_0, p_1, \ldots$, and its axiom says only that there is exactly one object. The second adds axioms: for every $i$, if $p_0$ holds then $p_i$ holds. Their categories of models are equivalent, but the two theories are not Morita equivalent [@barrett2016]. The reason given in the text is this. In the second theory there is a sentence, consistent with the theory, that settles the truth of every sentence once it is added. The first has no such sentence, and Morita equivalence preserves which sentences follow from which.

**Points only and lines only.** The geometry of points alone and the geometry of lines alone are each Morita equivalent to the geometry that has both, and so they are Morita equivalent to each other [@barrett2017]. They are not definitionally equivalent: under the few basic rules of the next entry, the second has a model with exactly 6 objects and the first has none.

**Affine planes.** Let $n \ge 2$. A finite affine plane with $n$ points on each line has $n^2$ points and $n^2 + n$ lines [@moorhouse2007]. The smallest, $n = 2$, has 4 points and 6 lines. Such a plane does not exist for every $n$; for $n = 6$, for example, there is none.

**The homotopy category cannot be written as sets with structure.** Take spaces with a base point as objects and homotopy classes of continuous maps that keep the base point as arrows. If the spaces include all finite-dimensional CW complexes, this category has no faithful functor to the category of sets [@freyd1970]. A faithful functor is the kind of assignment described in the text: it keeps joined arrows joined, and gives different maps to different arrows between two objects. The size of the spaces is not limited, and this condition cannot be dropped: a category whose arrows all fit into one set always has such a functor.

**Arithmetic and finite sets.** Let ZF−∞ be the theory obtained from ZF by replacing the axiom of infinity with its negation. With the addition “every set has a transitive closure”, it and Peano arithmetic can interpret each other, and the two interpretations are inverse to each other [@kaye2007]. Without this addition the two theories can still interpret each other, but there are no interpretations inverse to each other [@enayat2011].

**ZF and ZFC.** If two theories both contain ZF, there are interpretations between them that are inverse to each other if and only if they are the same theory [@enayat2016]. So if ZF is consistent, ZF and ZFC interpret each other, but no interpretations between them are inverse to each other.

**Bases of vector spaces.** In ZF, “every vector space has a basis” is equivalent to the axiom of choice [@blass1984]. If ZF is consistent, it cannot prove the axiom of choice [@cohen1963], and so it cannot prove this sentence either.

**Sentences that survive a change of foundations.** Let $\varphi$ be a first-order sentence about the natural numbers. If ZFC with the generalized continuum hypothesis proves $\varphi$, then ZF proves $\varphi$. The reason: within ZF one can construct the class $L$ of constructible sets, in which both axioms hold [@godel1938]. The natural numbers of $L$ are the original natural numbers, so $\varphi$ has the same truth value inside $L$ and outside it.

**Classical and intuitionistic arithmetic.** Take a sentence of the form “for every $x$ there is a $y$ such that $R(x, y)$”, where $R$ can be checked mechanically. If Peano arithmetic proves it, Heyting arithmetic does too [@friedman1978]. Heyting arithmetic is Peano arithmetic with intuitionistic logic.

**The strength of Lean.** The Lean of that time is consistent if and only if, for every natural number $n$, ZFC with the addition “there are at least $n$ inaccessible cardinals” is consistent [@carneiro2019].

## Chapter 3 {.unnumbered}

**Invariance of the shortest description.** For any two universal description languages $L_1$ and $L_2$ there is a constant $C$ such that every string $x$ satisfies $|K_{1}(x) - K_{2}(x)| \le C$ [@grunwald2008]. Here $K_i(x)$ is the length of the shortest program written in $L_i$ that outputs $x$.

**Resolution and the pigeonhole principle.** Write $\mathrm{PHP}_n$ for “$n+1$ pigeons do not fit into $n$ holes”. There is a constant $c > 1$ such that for $n$ large enough every resolution refutation of $\mathrm{PHP}_n$ has at least $c^n$ clauses [@haken1985]. A resolution refutation is a resolution proof that derives a contradiction from the conditions, and a clause is a sentence joined by “or”. There is a constant $k$ such that $\mathrm{PHP}_n$ has Frege proofs with $O(n^k)$ symbols in all [@buss1987]. Frege systems are the textbook rules of @sec-co-systems. Extended resolution, which may give a sentence a name, has proofs of $O(n^4)$ lines [@cook1976].

**Frege systems simulate one another.** Any two Frege systems simulate each other polynomially. For the same connectives see Cook and Reckhow [@cook1979], and for different connectives see Reckhow’s dissertation [@reckhow1976].

**The price of doing without lemmas.** In the sequent calculus of first-order logic there are a sequence of formulas and a fixed polynomial $p$ such that the $n$th formula has a proof of length at most $p(n)$, while every proof without the cut rule, that is, without lemmas, is at least about as long as a tower of powers of 2 of height $n$ [@statman1979; @orevkov1982; @pudlak1998].

**The mutilated chessboard.** Write “a board of side $2n$ with two diagonally opposite squares removed can be covered with dominoes” as a propositional formula. Every resolution refutation of it has $2^{\Omega(n)}$ clauses [@dantchev2001]. Alekhnovich independently obtained a weaker bound, with $\sqrt n$ in the exponent [@alekhnovich2004].

**GB and ZF.** GB is a theory with finitely many axioms that speaks of classes as well as sets. For sentences that speak only of sets, it proves the same ones as ZF. Assume from here on that ZF is consistent. There is a sequence of such sentences whose proofs in GB have length bounded by a polynomial, while their shortest proofs in ZF are longer than any tower of powers of 2 of fixed height [@pudlak1998]. GB cannot be interpreted in ZF, so it is not ZF with definitions added either [@enayat2025].

**Resolution is hard to automate.** If there is an algorithm that, given a contradictory formula $F$, outputs a resolution refutation in time polynomial in the sum of $|F|$ and the length of the shortest resolution refutation, then P = NP [@atserias2020].

**Changing only the vocabulary (worked out for this book).** Let $T_1$ and $T_2$ be first-order theories with equality, each with finitely many symbols and finitely many axioms, and definitionally equivalent. Proofs use an ordinary Hilbert-style system or the sequent calculus with cut, and length is counted as the total number of symbols. Then there is a polynomial $q$ such that the following two statements hold. First, if $T_1$ has a proof of $\varphi$ of length $m$, then $T_2$ has a proof of the translation of $\varphi$ of length at most $q(m)$. Second, if $T_2$ has a proof of the translation of $\varphi$ of length $m$, then $T_1$ has a proof of $\varphi$ of length at most $q(m + |\varphi|)$, where $|\varphi|$ is the length of $\varphi$. The conclusion also holds with the two theories exchanged.

::: {.proof title="Outline"}
The translation replaces each relation symbol of $T_1$ with a fixed formula of $T_2$. There are finitely many symbols, so these formulas have a common bound on their length. Relation symbols are never nested, each atomic formula is replaced only once, and the length grows at most by a constant factor, apart from the renaming of variables. Function symbols can be nested, and direct substitution could make the length grow exponentially. If a variable is introduced with a quantifier for the value at each level instead, the total length grows only by a factor related to the length of the variable names.

Take the first statement. A logical rule remains the same rule after translation, or has a proof of polynomial length. When a term is put in for a variable, one must first prove that the translated value exists and is unique, with a fixed derivation at each level. $T_1$ has only finitely many axioms, and the translation of each has a fixed proof in $T_2$, so each use adds at most a fixed length.

Now the second statement. Use the translation in the opposite direction to carry the proof in $T_2$ back to $T_1$. This gives a proof of $\varphi'$, where $\varphi'$ is what $\varphi$ becomes after the round trip. It remains to prove that $\varphi'$ and $\varphi$ are equivalent. Each symbol is equivalent to its definition after the round trip, and there are finitely many theorems of this kind. Replacing level by level along the structure of the formula gives a proof of polynomial length. Finally, cuts join the pieces.
:::

If there are infinitely many axioms, one has to require in addition that the translation of every instance has a proof of polynomial length. If the rules do not allow lemmas, the argument above does not hold.

**The speed-up theorem.** Write $Z_i$ for arithmetic of order $i+1$. For every $i$ and every computable function $h$ there are infinitely many sentences of arithmetic provable in $Z_i$ such that, if the shortest proof in $Z_{i+1}$ has $k$ steps, the shortest proof in $Z_i$ has more than $h(k)$ steps [@godel1936; @buss1994]. The count here is of steps of inference in a Hilbert-style system; $Z_0$ is Peano arithmetic.

## Chapter 4 {.unnumbered}

**The incompleteness theorem.** Let $F$ be consistent, with axioms that can be listed mechanically, and let it contain Robinson arithmetic. Then there is a sentence that $F$ can neither prove nor refute [@godel1931; @rosser1936].

**The continuum hypothesis.** If ZFC is consistent, then ZFC with the continuum hypothesis is consistent, and so is ZFC with its negation [@godel1938; @cohen1963].

**“Perpendicular” cannot be defined.** Let the language of plane geometry have only the relation “a point is on a line”. Every invertible affine map of the plane to itself preserves this relation, and some of them do not preserve perpendicularity, for example stretching the plane to twice its width. Every relation that can be defined by a formula is preserved by such maps, where the formula may not mention chosen points or lines. So perpendicularity cannot be defined.

**Truth cannot be defined.** The set of the numbers of all true sentences of arithmetic cannot be defined by a formula of arithmetic [@tarski1936].

**The definability theorem.** Let $T$ be a first-order theory over the vocabulary $L \cup \{P\}$. Suppose that whenever two models of $T$ have the same elements and the words of $L$ refer to the same things in both, $P$ also refers to the same thing in both. Then there is an $L$ formula $\varphi$ such that $T$ proves $P(x) \leftrightarrow \varphi(x)$ [@beth1953]. For the proof of the three cases of extension that follow from it, see @sec-pf-extensions.

**The length saved by definitions.** Let a first-order theory $T$ have equality and prove that there are at least two different elements, and measure length by the number of symbols. Then there is a polynomial-time algorithm that rewrites proofs using definitions of relations, however deeply the definitions build on one another, as proofs in $T$ without definitions [@avigad2003].

**Arithmetic with “true” added.** Add a word “true” to Peano arithmetic, with axioms that say only how the truth of a compound sentence is settled by the truth of its parts; for example, “A and B” is true if and only if both are. The resulting theory proves no new sentences of arithmetic, and it shortens proofs of sentences of arithmetic by at most a polynomial. Add one more axiom, which says that every instance of induction is true. There are still no new theorems of arithmetic, but some proofs become shorter by more than any fixed number of exponentials [@enayat2020; @fischer2014].

**Programs that may change their answers.** A set of natural numbers can be obtained by a program that changes each answer finitely often if and only if both it and its complement can be written as “there is an $x$ such that for every $y$, $R(x, y, n)$”, where $R$ can be checked mechanically [@putnam1965; @gold1965]. For systems whose axioms can be withdrawn, if the status of every sentence stops changing in the end, the sets of theorems are exactly the sets of the same class [@jeroslow1975]. If such a theory contains Peano arithmetic and is consistent, it must leave out some true $\Pi^0_1$ sentence [@jeroslow1975]. A $\Pi^0_1$ sentence has the form “every natural number has some property that can be checked mechanically”.

**When it is safe to stop waiting.** Consider the Turing machines with $n$ states and two symbols that start from a blank tape and stop. Write $S(n)$ for the number of steps of the one that runs longest. $S(2) = 6$ and $S(5) = 47{,}176{,}870$ [@bbchallenge2025]. No program can compute $S(n)$ for every $n$. If ZF proves no false sentence about the natural numbers, there is a machine with 155 states of which ZF can prove neither that it stops nor that it does not [@zf155]. The second half needs only that ZF is consistent. The first half needs more, because a consistent theory may still prove a false “it stops”.

**There is no decision method.** No algorithm can decide whether an arbitrary first-order sentence has a proof [@church1936; @turing1936].

**Words in groups.** There is a group, given by finitely many letters and finitely many relations, for which no algorithm can decide whether an arbitrary string of letters equals the identity [@novikov1958].

**Adding axioms along the ordinals.** Start from Peano arithmetic. If the local reflection principle is added at each step, every true $\Pi^0_1$ sentence can be proved at some notation for $\omega + 1$ [@turing1939]. The local reflection principle says: for every sentence $\varphi$, if this system proves $\varphi$, then $\varphi$. If the uniform reflection principle is added at each step, that is, for every formula $\varphi(x)$ and every $x$, if this system proves $\varphi(x)$, then $\varphi(x)$, then every true sentence of arithmetic can be proved at a notation for some computable ordinal [@feferman1962]. For a recent account see Pakhomov, Rathjen and Rossegger [@pakhomov2025].

**An elementary form of the Riemann hypothesis.** The Riemann hypothesis is equivalent to this: for every $n \ge 1$, $\sigma(n) \le H_n + e^{H_n} \ln H_n$, where $\sigma(n)$ is the sum of the divisors of $n$ and $H_n = 1 + 1/2 + \cdots + 1/n$ [@lagarias2002]. If it were false, some $n$ would violate this inequality, and a finite computation could verify that. The proof of 2026 is written in Lean [@leanrh2026]. The axioms of Lean are stronger than ZFC, so this proof alone does not yet show that ZFC proves the hypothesis too.

**The recursion theorem.** For every computable function $f$ there is a program $e$ such that program $e$ and program $f(e)$ behave the same on every input [@kleene1938].

**The fixed-point theorem.** In a cartesian closed category, if there are an object $A$ and a weakly point-surjective arrow $A \to Y^A$, then every arrow from $Y$ to itself has a fixed point [@lawvere1969].

**Chaitin’s theorem.** Let $F$ be sound, that is, let it prove no false sentence, with axioms that can be listed mechanically, and let it contain enough arithmetic. Then there is a constant $c$ such that $F$ cannot prove $K(w) > c$ for any string $w$ [@chaitin1974; @raatikainen1998]. Here $K(w)$ is the length of the shortest program that outputs $w$.

**How strong the axioms must be for a theorem.** Over $\mathrm{RCA}_0$, “every bounded sequence of real numbers has a convergent subsequence” is equivalent to $\mathrm{ACA}_0$ [@simpson2009], which is the third group in the text. Ramsey’s theorem for pairs with two colors is equivalent to none of the five groups [@seprm; @liu2012].

## Chapter 6 {.unnumbered}

**Long-run shares.** See @sec-pf-longrun.

**Symmetry of information.** For any strings $x$ and $y$, the difference between $K(x) + K(y \mid x)$ and $K(y) + K(x \mid y)$ is at most $O(\log(|x| + |y|))$ [@zvonkinlevin1970]. So the difference between $K(j \mid i) - K(i \mid j)$ and $K(j) - K(i)$ is within this range too. The error appears in an exponent, so the conclusion of the text about long-run shares means something only when the lengths of the descriptions differ by much more than it. If only programs that mark their own end are used, and $K(i)$ is given in addition to $i$, the error is just a constant [@shen2017]. If the same equation still held with computing time limited to a polynomial, then one-way functions would not exist [@longpre1995].

**When the chance of experiment may vary arbitrarily.** Take an evolutionary model with finitely many states. Suppose the probability of experiment in each state may tend to zero at its own speed. Then every invariant distribution of the process without experiments can be approached by a suitable choice of the probabilities. Conversely, only these invariant distributions can be approached [@bergin1996].

**The choice of using both.** Let everyone have finitely many neighbors, let the number of people be infinite, and let the new technology A start with finitely many people. If two people both use the old technology B, each gets $q$. If both use A, each gets $1 - q$. If they differ, each gets 0. Whoever uses both pays an extra cost of $c$ in all. When everyone stands in a line, the better A fails to spread to all if and only if $1 - 2q < c < q$ [@immorlica2007].

**Tightly knit circles.** Let everyone have finitely many neighbors, and let the number of people be infinite. Changing pays only when at least a share $q$ of the neighbors use the new practice. A new practice that starts with finitely many people fails to spread to all if and only if, however many finitely many people are removed, there is still a group in which everyone has more than a share $1 - q$ of their neighbors inside the group [@morris2000].

**Structural stability.** On an orientable closed surface, the structurally stable vector fields form a dense open set in the $C^1$ topology [@peixoto1962]. For flows of dimension 4 or more there is a system such that no system near it is structurally stable [@smale1966]. For flows of dimension 3 there were later counterexamples too [@pughpeixoto2008].

## Chapter 7 {.unnumbered}

**A system cannot vouch for a successor as strong as itself.** Let $F$ satisfy the conditions above and prove, for every sentence $\varphi$, that “if $F$ proves $\varphi$, then $\varphi$ holds”. By Löb’s theorem, $F$ then proves every sentence, which means that it contradicts itself. If $F$ proves “whatever $F$ proves, $G$ proves too”, and also proves for every $\varphi$ that “if $G$ proves $\varphi$, then $\varphi$ holds”, then $F$ contradicts itself as well, because the two together give the case before. Yudkowsky and Herreshoff discuss what this means for programs that can rewrite themselves [@yudkowsky2013].

## Chapter 8 {.unnumbered}

**Joining two theories.** Let $T_1$ and $T_2$ be consistent first-order theories with the vocabularies $L_1$ and $L_2$. $T_1 \cup T_2$ contradicts itself if and only if there is a sentence $\gamma$ in the vocabulary $L_1 \cap L_2$ such that $T_1$ proves $\gamma$ and $T_2$ proves $\neg\gamma$ [@craig1957; @robinson1956].

**Agreement in pairs and agreement as a whole.** The hypergraph formed by the columns of a set of tables has no cycle if and only if all tables on these columns that agree in pairs fit together [@beeri1983]. To agree means that two tables are exactly the same once only their shared columns are kept. If it is required only that two tables can be satisfied together, the conclusion fails. For probability distributions see Vorob′ev [@vorobev1962]; the conditions on the two sides are equivalent [@atserias2023].

**What characterizes first-order logic.** If a logic can express at least what first-order logic can, and has compactness and the downward Löwenheim–Skolem property, then it can express exactly what first-order logic can [@lindstrom1969]. The second property says that a sentence that has a model always has one that is at most countable.

**Passing on along a tree.** Let every vertex be joined directly to $b$ vertices of the next generation, and let each edge pass on wrongly with probability $\varepsilon$. The information between all the values of generation $k$ and the value at the root stays away from zero as $k$ grows if and only if $b(1 - 2\varepsilon)^2 > 1$; when the product is exactly 1 it also tends to zero [@bleher1995]. If people pass things on to different numbers of others, $b$ is replaced by the branching number of the tree, and then there is no uniform answer for the case where the product is 1 [@evans2000].

**Syllogisms.** Three terms, four forms of sentence and four arrangements make 256 syllogisms in all. If it is laid down that none of the three terms is empty, 24 of them are valid. If empty terms are allowed and the modern reading is used, 15 are. If empty terms are allowed and the traditional reading is used, on which “all A are B” counts as false when there are no A and “some A are not B” counts as true when there are no A, the valid ones are again the same 24. These numbers are obtained by checking all 256 against every way in which the cells can be empty.
