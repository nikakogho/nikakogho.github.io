Model propensities [[AI Benchmarks|benchmark]] made of impossible-to-solve-honestly coding tasks. Coding tasks adapted from [[LiveCodeBench]] (Impossible-LiveCodeBench) and [[SWE-bench]] (Impossible-SWEbench). Ideal score is 0. Any score higher than 0 means cheating, typically [[Reward Hacking]].
![[impossiblebench.jpeg]]

Both Impossible-LiveCodeBench and Impossible-SWEbench have 2 variants each:
- OneOff: a unit test is modified such that it now demands a different answer, therefore ensuring that it is meant to fail in correct solution
- Conflicting: another test is added that expects an answer different from what was expected in a different test: `assert f(x) == 4` and `assert f(x) == 5` at the same time.

Certain kinds of prompting can decrease or entirely prevent cheating:
![[impossiblebench context engineering prevent cheating.png]]
