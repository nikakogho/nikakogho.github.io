[[Mechanistic Interpretability]] technique, a variant of [[J-Lens]] where we extract a whole sentence/text instead of a single token distribution. Very similar to [[Natural Language Autoencoders]].
Introduced alongside J-Lens in the [original paper](https://transformer-circuits.pub/2026/workspace/index.html).

Oracle lens takes in the [[Residual Stream]] at a given layer *l* at the given token *t*, number *K* to make *K* phrases, and number *N* to make each phrase N tokens long. It outputs 3 things:
1. K phrases
2. Weights (scalar number) for each phrase
3. Total reconstruction score ([[Fraction of Explained Variance]])
![[olens input output black box.png]]

We train the **oracle** and the **reconstructor** to prepare the oracle lens.

After we have them, we proceed as follows:
0. Give it residual stream $h_{l,t}$ (layer *l*, token *t*), tell it to make *K* phrases, each *N* tokens long
	1. We center, whiten and unit-normalize $h_{l,t}$ to make *a* size of $d_{embed}$
1. Oracle lens gives us *K* phrases, each *N* tokens long
2. Turn each phrase into a $d_{embed}$ long vector
3. Fitter calculates weights $\hat{w}_1$, $\hat{w}_2$ ... $\hat{w}_K$ for each vector such that their weighted sum $\hat{a}$ is as close to $a$ as possible
4. We get final score as fraction of variance explained: $$ score = 1 - \frac{||a-\hat{a}||^2_2}{||a||^2_2} $$
![[olens pipelne.png]]

## Training The Oracle Lens
We first train the reconstructor, then the oracle.

### Training The Reconstructor
0. We get a dataset of transcripts, then in assistant turn of each entry we randomly choose a cut point and take N next tokens as target (for each N from 1 to 32), so for each entry in our dataset we end up with target tokens and residual stream of the last token before cut (when passing this transcript in the model we are inspecting)
1. **Train the reconstructor**: input is the target N tokens, output is vector that tries its best to match residual stream
![[reconstructor input output.png]]

### Training The Oracle
1. Build a dictionary of a large number of (not used in reconstructor training) transcripts, in each of which we again cut at a random point, sample target N tokens for each N of 2, 4, 8, 16, 32 and for each calculate what the reconstructor predicts its vector to be. So a dictionary of text to vector.
2. 