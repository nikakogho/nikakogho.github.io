[[Mechanistic Interpretability]] technique, a variant of [[J-Lens]] where we extract a whole sentence/text instead of a single token distribution.
Introduced alongside J-Lens in the [original paper](https://transformer-circuits.pub/2026/workspace/index.html).

We must first train the oracle lens.
After we have it, we use it as follows:
0. Give it residual stream $h_{l,t}$ (layer *l*, token *t*), tell it to make *K* phrases, each *N* tokens long
1. Oracle lens gives us *K* phrases, each *N* tokens long
2. Turn each phrase into a $d_{embed}$ long vector
3. 

## Training The Oracle Lens
TODO