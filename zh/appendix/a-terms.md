---
status: done
synopsis: 书中术语的含义、英文和出处。
---
# 附录甲　术语表 {#sec-terms}

按主题排列。英文是文献中通行的说法；标“本书”的，是本书给出的用法。

:::: {.table title="结构与等价"}
| 术语 | 英文 | 意思 | 见 |
|---|---|---|---|
| 结构（本书） | structure | 由三件事规定：有哪些对象，允许哪些操作，怎样算相同 | @sec-st-three |
| 同构 | isomorphism | 改一改名字就能完全对上 | @sec-st-same |
| 母结构 | mother structures | 布尔巴基列出的三种基本结构：代数、序、拓扑 | @sec-st-bourbaki |
| 箭头 | arrow, morphism | 从一个对象到另一个对象的一种联系 | @sec-st-category |
| 范畴 | category | 对象和箭头，箭头可以相接，满足结合律，每个对象有一个“什么也不做”的箭头 | @sec-st-category |
| 函子 | functor | 把一个范畴的对象和箭头成套地换成另一个范畴的，并且保持相接 | @sec-preface |
| 理论 | theory | 用固定词汇写出的一组句子 | @sec-eq-theories |
| 模型 | model | 符合一套理论的具体东西；另一个意思是由假设推出结论的简化情形，书中标为〔模型〕 | @sec-eq-theories |
| 定义等价 | definitional equivalence | 用旧词汇定义新的关系和运算，来回一趟回到原处 | @sec-eq-levels |
| Morita 等价 | Morita equivalence | 定义等价之外，还允许用旧对象造出新的种类 | @sec-eq-morita |
| 范畴等价 | categorical equivalence | 两套理论的模型之间，箭头完全对得上 | @sec-eq-categorical |
| 互逆的解释 | bi-interpretation | 两套理论互相解释，并且来回都回到原处；允许用几样旧对象表示一样新对象 | @sec-eq-weaker |
| 相容性强度 | consistency strength | 比较两套理论：一套不自相矛盾，能否用很初等的办法推出另一套也不自相矛盾 | @sec-eq-weaker |
| 泛等公理 | univalence axiom | 两个类型相等，恰好就是它们等价 | @sec-eq-univalence |
::::

:::: {.table title="代价与界限"}
| 术语 | 英文 | 意思 | 见 |
|---|---|---|---|
| 翻译的代价（本书） | cost of translation | 把一个结构里的内容改写到另一个结构里所费的力气 | @sec-co-translation |
| 最短描述 | Kolmogorov complexity | 能印出一串符号的最短的程序 | @sec-co-saying |
| 引理 | lemma；cut | 先证好、后面反复使用的结论 | @sec-co-lemmas |
| 归结法 | resolution | 只用一条规则的证明方法，中间只能写用“或”连成的句子 | @sec-co-systems |
| 多项式、指数 | polynomial, exponential | 随题目大小 $n$ 增长的两种快慢：按 $n$ 的固定次方，或者按某个数的 $n$ 次方 | @sec-co-systems |
| NP 问题 | NP | 答案容易检查的问题；其中最难的一批，一般相信没有快速的解法 | @sec-co-finding |
| 证明助手 | proof assistant | 逐步检查证明的程序，例如 Lean | @sec-cl-ai |
| 泛构造 | universal construction | 满足要求的东西里最省的一个，别的都可以唯一地从它得到 | @sec-co-bourbaki |
| 伴随函子 | adjoint functors | 一边的一种问题总能换成另一边的一种问题，答案完全一致 | @sec-limits |
| 连续统假设 | continuum hypothesis | 自然数的无穷和实数的无穷之间，没有别的大小 | @sec-li-unprovable |
::::

:::: {.table title="停滞与突破"}
| 术语 | 英文 | 意思 | 见 |
|---|---|---|---|
| 停滞 | stagnation | 一个领域很久没有采用新的结构，不说明原因 | @sec-lk-conditions |
| 锁死 | lock-in | 有更好的结构，人们知道它更好，大家一起换合算，却没有换 | @sec-lk-conditions |
| 采用门槛 | adoption threshold | 别人当中换了的比例超过它，自己换才划算 | @sec-lk-threshold |
| 协调问题 | coordination problem | 和别人一致本身就有好处的情形 | @sec-lk-coordination |
| 自然实验 | natural experiment | 比较一个外来的变化发生前后的情况 | @sec-lk-barrier |
| 恒星视差 | stellar parallax | 地球绕太阳时，近处恒星看上去的位置的微小移动 | @sec-to-instruments |
| 自举 | bootstrapping | 用自己造出自己 | @sec-wo-inside |
| 构件（本书） | building block | 以后能反复使用、使原有内容写得更短的部分 | @sec-wo-ended |
::::
