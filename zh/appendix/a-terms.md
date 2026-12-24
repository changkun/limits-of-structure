---
status: done
synopsis: 书中术语的含义、英文和出处。
---
# 附录甲　术语表 {#sec-terms}

按主题排列，第一张表的次序与 @sec-basics 相同。英文是文献中通行的说法；标“本书”的，是本书给出的用法。

:::: {.table title="集合、证明与计算"}
| 术语 | 英文 | 意思 | 见 |
|---|---|---|---|
| 对应、函数 | function, map | 给一个集合的每个元素，指定另一个集合的恰好一个元素 | @sec-ba-sets |
| 等价关系 | equivalence relation | “算同一个”的关系：和自己算同一个，可以调换，可以传递 | @sec-ba-sets |
| 自同构 | automorphism | 把元素换了位置，却保持一切规定的换法 | @sec-ba-sets |
| 词汇 | language, signature | 一套理论可以使用的名字、运算和关系 | @sec-ba-proof |
| 一阶 | first-order | “对每个”和“有一个”只管一样一样的东西，不管东西组成的集合 | @sec-ba-proof |
| 证明 | proof | 有限的一串句子，每一句是公理，或者由前面的句子按规则得到 | @sec-ba-proof |
| 相容 | consistent | 不能同时证明一句话和它的否定 | @sec-ba-proof |
| 独立 | independent | 既不能证明，也不能否定 | @sec-ba-proof |
| 完备性定理 | completeness theorem | 在每个模型里都真的话，一定能证明 | @sec-ba-models |
| 紧致性 | compactness | 任意有限条公理都有模型，全部公理就有模型 | @sec-ba-models |
| 定义 | explicit definition | 规定一个新词的意思就是某一句用旧词写的话 | @sec-ba-definitions |
| 能判定 | decidable | 有程序对每个问题都停下来，给出正确的回答 | @sec-ba-computing |
| 能列出 | computably enumerable | 有程序把其中的东西一个个写出来，每一个迟早出现 | @sec-ba-computing |
| 图灵机 | Turing machine | 图灵设想的最简单的计算机，在一条纸带上逐格读写 | @sec-li-revising |
| 不完全性定理 | incompleteness theorems | 相容、公理可以检查、又包含基本算术的系统，总有既不能证明也不能否定的话，也证明不了自己相容 | @sec-ba-self |
| 勒布定理 | Löb's theorem | 能证明“只要我证明了甲，甲就成立”的系统，已经能证明甲 | @sec-ba-self |
| 自然变换 | natural transformation | 两个函子之间，对每个对象都一致的操作 | @sec-ba-arrows |
| 泛性质 | universal property | 用“每个满足同样要求的东西，和它之间恰好有一个箭头”来刻画一个对象 | @sec-ba-arrows |
| 米田引理 | Yoneda lemma | 一个对象由它收到的全部箭头确定，差别最多是换个名字 | @sec-ba-arrows |
::::

:::: {.table title="结构与等价"}
| 术语 | 英文 | 意思 | 见 |
|---|---|---|---|
| 结构（本书） | structure | 由三件事规定：有哪些对象，允许哪些操作，怎样算相同 | @sec-st-three |
| 同构 | isomorphism | 改一改名字就能完全对上 | @sec-st-same |
| 母结构 | mother structures | 布尔巴基列出的三种基本结构：代数、序、拓扑 | @sec-st-bourbaki |
| 箭头 | arrow, morphism | 从一个对象到另一个对象的一种联系 | @sec-st-category |
| 范畴 | category | 对象和箭头，箭头可以相接，满足结合律，每个对象有一个“什么也不做”的箭头 | @sec-st-category |
| 函子 | functor | 把一个范畴的对象和箭头成套地换成另一个范畴的，保持相接，也保持“什么也不做” | @sec-ba-arrows |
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
| 扩充（本书） | extension | 往一套理论里加公理或者新词；只有三种情形 | @sec-li-extensions |
| 插值定理 | interpolation theorem | 甲能推出乙时，中间总有一句只用双方共有的词的话 | @sec-pf-interface |
| 对角线论证 | diagonal argument | 把表的对角线逐格改动，得到表里没有的一行 | @sec-li-diagonal |
| 实验逻辑 | experimental logic | 公理可以加进来也可以撤掉的系统 | @sec-li-revising |
| 归结法 | resolution | 只用一条规则的证明方法，中间只能写用“或”连成的句子 | @sec-co-systems |
| 多项式、指数 | polynomial, exponential | 随题目大小 $n$ 增长的两种快慢：按 $n$ 的固定次方，或者按某个数的 $n$ 次方 | @sec-co-systems |
| NP 问题 | NP | 答案容易检查的问题；其中最难的一批，一般相信没有快速的解法 | @sec-co-finding |
| 证明助手 | proof assistant | 逐步检查证明的程序，例如 Lean | @sec-cl-ai |
| 泛构造 | universal construction | 满足要求的东西里最省的一个，别的都可以唯一地从它得到 | @sec-co-bourbaki |
| 伴随函子 | adjoint functors | 一边的一种问题总能换成另一边的一种问题，答案完全一致 | @sec-ba-arrows |
| 连续统假设 | continuum hypothesis | 自然数的无穷和实数的无穷之间，没有别的大小 | @sec-li-unprovable |
::::

:::: {.table title="停滞与突破"}
| 术语 | 英文 | 意思 | 见 |
|---|---|---|---|
| 停滞 | stagnation | 一个领域很久没有采用新的结构，不说明原因 | @sec-lk-conditions |
| 锁死 | lock-in | 有更好的结构，人们知道它更好，大家一起换合算，却没有换 | @sec-lk-conditions |
| 采用门槛 | adoption threshold | 别人当中换了的比例超过它，自己换才划算 | @sec-lk-threshold |
| 协调问题 | coordination problem | 和别人一致本身就有好处的情形 | @sec-lk-coordination |
| 长期的比例 | stationary distribution | 时间足够长以后，停在每个状态的时间各占多少 | @sec-ba-chance |
| 滞后 | hysteresis | 条件恢复以后，局面不恢复 | @sec-lk-hysteresis |
| 结构稳定 | structural stability | 稍加扰动，一个系统的面貌不变 | @sec-lk-hysteresis |
| 接口（本书） | interface | 各部分相接的地方；对两套理论来说，就是共用的词 | @sec-in-interface |
| 自然实验 | natural experiment | 比较一个外来的变化发生前后的情况 | @sec-lk-barrier |
| 恒星视差 | stellar parallax | 地球绕太阳时，近处恒星看上去的位置的微小移动 | @sec-to-instruments |
| 自举 | bootstrapping | 用自己造出自己 | @sec-wo-inside |
| 构件（本书） | building block | 以后能反复使用的部分；它使原有内容写得更短，或者使从前分不出的东西能够分开 | @sec-wo-ended |
::::
