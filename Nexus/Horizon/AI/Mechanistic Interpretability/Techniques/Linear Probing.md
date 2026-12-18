A [[Mechanistic Interpretability]] technique where we compute a linear function that tells us a binary answer (yes/no, true/false, positive/negative…) to some question based on a vector taken from [[Residual Stream]] of an [[Large Language Models|LLM]] at some given layer *l* at some given token *t* (typically last token).

## Contrast-Consistent Search
Method to use when we don’t have ground-truth labels.

Multiple ways to compute it but in the end we have [[Logistic Regression]]:
$$ p_{\theta,b}(h) = \sigma(\theta^Th+b)$$
where
- h is the hidden activation vector
- p is probability that answer is “Yes”
- $\theta$ and b are learned parameters of function b learned such that
    - p(z<sup>+</sup>) + p(z<sup>-</sup>) is as close to 1 as possible, so we minimize consistency loss $$ L_{consistency} = (p_z^+ + p_z^- - 1)^2$$
    - We are maximally confident in one answer so $$ L_{confidence} = min(p_z^+,p_z^-)^2$$
    - So total loss of $$ L_{CCS} = \frac{1}{N} \sum_{z=1}^N [L_{consistency} + L_{confidence}]$$
Though here we don’t know whether we learned to say affirmative or negative so we check for both and assume we learned whichever gives lower loss on test set.

Like Contrastive Activation Addition in [[Steering Vectors]], but for when we don’t have ground-truth labels.