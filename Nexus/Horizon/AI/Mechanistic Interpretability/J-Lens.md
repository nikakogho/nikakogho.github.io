A [[Mechanistic Interpretability]] technique that [[Anthropic]] claims is probing into the [[Global Workspace]] of a [[Large Language Models|large language model]].

Better [[Logit Lens]] essentially, which assumes that [[Residual Stream]]’s representation at layer *l* does not necessarily mean the same thing that it will mean in last layer, so first does that “layer translation” with a [[Jacobian]] and then does the unembedding.

Logit lens is a special case of J lens where the Jacobian is identity matrix (rests on assuming residual stream’s value at layer *l* means the same as it does at last layer).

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
2. We then average these across each t’ (assuming there are *n* total subsequent tokens) to get $$ J_{local} (s,l,t) = \frac{1}{n}\sum_{t'}J_{local}(s,l,t,t')$$
3. Then we average for all tokens *t* to get the Jacobian for this layer (assuming we have *m* tokens) at this prompt and we get $$ J_{local}(s,l) = \frac{1}{m}\sum_tJ_{local}(s,l,t) $$
4. And the final Jacobian matrix is averaged across all prompts (assuming *k* total prompts) as $$ J_l = \frac{1}{k}J_{local}(s,l) $$
5. And our final J Lens at layer *l* for token *t* is $$ z_{lens} = W_Unorm(J_lh_{l,t}) $$
$$\mathcal{J}$$

$\ell$

$$\mathcal{M}$$
## Variants of J-Lens
- [[R-Lens]]
- [[Template Lens]]
- [[Oracle Lens]] (O-Lens)