A [[Mechanistic Interpretability]] technique that [[Anthropic]] claims is probing into the [[Global Workspace]] of a [[Large Language Models|large language model]].

Better [[Logit Lens]] essentially, which assumes that [[Residual Stream]]’s representation at layer *l* does not necessarily mean the same thing that it will mean in last layer, so first does that “layer translation” with a [[Jacobian]] and then does the unembedding.

Logit lens is a special case of J lens where the Jacobian is identity matrix (rests on assuming residual stream’s value at layer *l* means the same as it does at last layer).

Anthropic claims that J lens lets us see into the model's workspace where a lot of complex thinking happens, and gives us some funny examples like
![[j lens damn.png]]

## Jacobian
Instead of directly doing unembedding on our residual stream at layer *l* at token *t*, we first “translate” it to final-layer residual space using a Jacobian matrix $\bar{J}_l$ and then do the final normalization and unembedding.

In other words, logit lens:
![[logit lens pipeline.png]]

J-lens:
![[j lens pipeline.png]]

### Calculating Jacobian Matrix
Our Jacobian Matrix is average of Jacobians across many prompts, across current and all future tokens of the given rollout.

Actual process is compressed, but we can imagine a clean mathematical equivalent as the following steps:
1. For a token sequence *s* at layer *l*, for each token position *t* and subsequent position *t’* >= t, we calculate a local Jacobian $$J_{local}(s,l,t,t’) = \frac{\partial h_{s,final,t’}}{\partial h_{s,l,t}} $$
2. We then sum these across each t’ to get $$ J_{local} (s,l,t) = \sum_{t'}J_{local}(s,l,t,t')$$
3. Then we average for all tokens *t* to get the Jacobian for this layer (assuming we have *m* tokens) at this prompt and we get $$ J_{local}(s,l) = \frac{1}{m}\sum_tJ_{local}(s,l,t) $$
4. And the final Jacobian matrix is averaged across all prompts (assuming *k* total prompts) as $$ J_l = \frac{1}{k}\sum_sJ_{local}(s,l) $$
5. And our final J Lens at layer *l* for token *t* is $$ z_{lens} = W_Unorm(J_lh_{l,t}) $$

Overall
$$ J_l = \frac{1}{k}\sum_{s=1}^k \underbrace{\frac{1}{m}\sum_{t=1}^m\underbrace{\sum_{t'}J_{local}(s,l,t,t')}_{J_{local}(s,l,t)}}_{J_{local}(s,l)}$$
And
$$ z_{lens} = W_Unorm(\underbrace{[\frac{1}{k}\sum_{s=1}^k \frac{1}{m}\sum_{t=1}^m\sum_{t'}J_{local}(s,l,t,t')]}_{J_l}h_{l,t}) $$

## Related Techniques
- [[Logit Lens]]
- [[Tuned Lens]]
- [[R-Lens]] - same shape as J lens, same use of $$ z_{lens} = W_Unorm(R_lh_{l,t}) $$ but $R_l$ is calculated differently from $J_l$
- [[Template Lens]] - instead of final output being a d<sub>vocab</sub> size vector of logits, it is scores for some *M* number of predefined words/phrases telling how much each one’s direction aligns to the residual stream at your given layer *l* for token *t*
- [[Oracle Lens]] (O-Lens) - you specify at runtime, *K* for number of phrases and *N* for number of tokens in each phrase and they get generated from your residual stream. You also get weight of each vector and a total reconstruction score
- [[Natural Language Autoencoders]] - takes in residual stream, decodes it into natural language description, then again encodes it into residual stream, trained to minimize reconstruction error. Unlike O-Lens, gives us a complete description of the content instead of a list of directions for words/phrases detected in residual stream
- [[Activation Oracles]] - takes in residual stream + natural language question about it, outputs a natural language response
- [[J++ Lens]] - improving J Lens by filtering which Jacobians we use, using Layer-wise Relevance Propagation to change backward pass, and removing non semantic tokens from calculated logits (space, punctuation etc) to focus on what matters
