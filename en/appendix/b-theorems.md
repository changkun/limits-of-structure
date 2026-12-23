---
status: done
synopsis: The theorems used in the text, with their conditions and sources.
---
# Appendix B: The Theorems, Stated Exactly {#sec-theorems}

The text gives only the general sense. The conditions are written out here, chapter by chapter. Except for the one marked “worked out for this book”, each theorem comes with its source only, or with a reason in a sentence or two.

## Chapter 1 {.unnumbered}

**Groups of four elements.** If a group has $n$ elements, every element $g$ satisfies $g^n = 1$. The proof in the text uses that the order can be exchanged, which is commutativity. All groups of four elements have it. The general case follows from Lagrange’s theorem, which does not need commutativity.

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

**The strength of Lean.** The Lean of that time is consistent if and only if, for every natural number $n$, ZFC with the addition “there are at least $n$ inaccessible cardinals” is consistent [@carneiro2019].

## Chapter 3 {.unnumbered}

**Invariance of the shortest description.** For any two universal description languages $L_1$ and $L_2$ there is a constant $C$ such that every string $x$ satisfies $|K_{1}(x) - K_{2}(x)| \le C$ [@grunwald2008]. Here $K_i(x)$ is the length of the shortest program written in $L_i$ that outputs $x$.

**Resolution and the pigeonhole principle.** Write $\mathrm{PHP}_n$ for “$n+1$ pigeons do not fit into $n$ holes”. There is a constant $c > 1$ such that for $n$ large enough every resolution refutation of $\mathrm{PHP}_n$ has at least $c^n$ clauses [@haken1985]. A resolution refutation is a resolution proof that derives a contradiction from the conditions, and a clause is a sentence joined by “or”. There is a constant $k$ such that $\mathrm{PHP}_n$ has Frege proofs with $O(n^k)$ symbols in all [@buss1987]. Frege systems are the textbook rules of @sec-co-systems. Extended resolution, which may give a sentence a name, has proofs of $O(n^4)$ lines [@cook1976].

**Frege systems simulate one another.** Any two Frege systems simulate each other polynomially. For the same connectives see Cook and Reckhow [@cook1979], and for different connectives see Reckhow’s dissertation [@reckhow1976].

**The price of doing without lemmas.** In the sequent calculus of first-order logic there are a sequence of formulas and a fixed polynomial $p$ such that the $n$th formula has a proof of length at most $p(n)$, while every proof without the cut rule, that is, without lemmas, is at least about as long as a tower of powers of 2 of height $n$ [@statman1979; @orevkov1982; @pudlak1998].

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

**There is no decision method.** No algorithm can decide whether an arbitrary first-order sentence has a proof [@church1936; @turing1936].

**Words in groups.** There is a group, given by finitely many letters and finitely many relations, for which no algorithm can decide whether an arbitrary string of letters equals the identity [@novikov1958].

**Adding axioms along the ordinals.** Start from Peano arithmetic. If the local reflection principle is added at each step, every true $\Pi^0_1$ sentence can be proved at some notation for $\omega + 1$ [@turing1939]. The local reflection principle says: for every sentence $\varphi$, if this system proves $\varphi$, then $\varphi$. A $\Pi^0_1$ sentence has the form “every natural number has some property that can be checked mechanically”. If the uniform reflection principle is added at each step, that is, for every formula $\varphi(x)$ and every $x$, if this system proves $\varphi(x)$, then $\varphi(x)$, then every true sentence of arithmetic can be proved at a notation for some computable ordinal [@feferman1962]. For a recent account see Pakhomov, Rathjen and Rossegger [@pakhomov2025].

**An elementary form of the Riemann hypothesis.** The Riemann hypothesis is equivalent to this: for every $n \ge 1$, $\sigma(n) \le H_n + e^{H_n} \ln H_n$, where $\sigma(n)$ is the sum of the divisors of $n$ and $H_n = 1 + 1/2 + \cdots + 1/n$ [@lagarias2002]. If it were false, some $n$ would violate this inequality, and a finite computation could verify that. The proof of 2026 is written in Lean [@leanrh2026]. The axioms of Lean are stronger than ZFC, so this proof alone does not yet show that ZFC proves the hypothesis too.

**The fixed-point theorem.** In a cartesian closed category, if there are an object $A$ and a weakly point-surjective arrow $A \to Y^A$, then every arrow from $Y$ to itself has a fixed point [@lawvere1969].

**Chaitin’s theorem.** Let $F$ be sound, with axioms that can be listed mechanically, and let it contain enough arithmetic. Then there is a constant $c$ such that $F$ cannot prove $K(w) > c$ for any string $w$ [@chaitin1974; @raatikainen1998]. Here $K(w)$ is the length of the shortest program that outputs $w$.

**How strong the axioms must be for a theorem.** Over $\mathrm{RCA}_0$, “every bounded sequence of real numbers has a convergent subsequence” is equivalent to $\mathrm{ACA}_0$ [@simpson2009], which is the third group in the text. Ramsey’s theorem for pairs with two colors is equivalent to none of the five groups [@seprm; @liu2012].
