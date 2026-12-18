[[Mechanistic Interpretability]] technique, similar to [[J-Lens]], but we extract a list of phrases instead of a single token distribution. Very similar to [[Natural Language Autoencoders]].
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
0. We get a dataset of transcripts, then in assistant turn of each entry we randomly choose a cut point and take N next tokens as target (random N from 1 to 32), so for each entry in our dataset we end up with target tokens and residual stream of the last token before cut (when passing this transcript in the model we are inspecting)
1. **Train the reconstructor**: input is the target N tokens, output is vector that tries its best to match residual stream

We now have the reconstructor:
![[reconstructor input output.png]]

### Training The Oracle
0. We initialize the oracle as a copy of the model we're probing
1. Build a dictionary of a large number of (not used in reconstructor training) transcripts, in each of which we again cut at a random point, sample target N tokens for each N of 2, 4, 8, 16, 32 and for each calculate what the reconstructor predicts its vector to be. So a dictionary of text to vector.
2. Run new so far unused transcripts through the model, for each pick some token position *t* and take residual stream $h_{l,t}$
3. [[Vector Whitening|Whiten]] each gathered activation from previous step
4. Create training data for [[Supervised Fine-Tuning (SFT)]]
	1. Pick some value for N (how many tokens long each phrase should be)
	2. Randomly take half the entries in dictionary that have N token long phrases, call this our **bucket**
	3. Picking the phrases:
		1. Leftover value is $r = a$
		2. We start at K = 1 and repeat till K = 16:
			1. Take a phrase from the **bucket** we haven't used that is closest to *a*
			2. We append that K-th member to our list as well and mark that phrase as used
			3. We fit nonnegative weights to selected list of phrases such that their weighted sum $\hat{a}$ is as close to $a$ as possible
			4. Leftover value is now $r = a - \hat{a}$
		3. We now have lists
			1. For K = 1 -> $[phrase_1]$
			2. For K = 2 -> $[phrase_1, phrase_2]$
			3. ...
			4. For K = 16 -> $[phrase_1, phrase_2 ... phrase_{16}]$
		4. Our SFT dataset entry is now
			1. The 16 phrases list
			2. N
			3. $h_{l,t}$
5. Do SFT
	1. For each entry in dataset (which gives us N, $h_{l,t}$ and top 16 phrases)
	2. As input we give a prompt that describes N and K (for some K values from 1 to 16) and also inject $h_{l,t}$ into oracle's residual stream at a designated place
	3. As output we expect literally the $"phrase_1, phrase_2 ... phrase_K"$
	4. We do normal [[Supervised Learning]]
6. Do [[Reinforcement Learning]]
	1. Acquire inputs of triplets $h_{l,t}$ (from assistant-turn conversations), some *K* and some *N*
	2. For each input triplet
		1. Sample completion from our current oracle, aiming to give us *K* phrases *N* tokens long (will penalize in reward if violated)
		2. The full oracle lens pipeline (input -> oracle -> reconstructor -> fitter -> score) gives us score, known as [[Fraction of Explained Variance]]
		3. We use this score as reward, along with small penalties on violating K or N, and train on this reward

We now have the oracle:
![[oracle black box in out.png]]
