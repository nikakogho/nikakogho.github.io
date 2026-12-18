A [[Mechanistic Interpretability]] technique improving [[J-Lens]] by filtering which Jacobians we use, using Layer-wise Relevance Propagation to change backward pass, and removing non semantic tokens from calculated logits (space, punctuation etc) to focus on what matters. Published by [[Kola Ayonrinde]] and [[Jack Lindsey]] as a [LessWrong post](https://www.lesswrong.com/posts/nc9dHfcB22JdMzGbr/j-lens-jacobian-filtering-enables-more-faithful-workspace).

We first train the J<sup>++</sup> Jacobian matrix for a given layer *l* in a given model, then use it at inference time to get logits.

## At Inference Time
[[Logit Lens]]:
![[logit lens pipeline.png]]

J Lens:
![[j lens pipeline.png]]

J++ Lens:
![[jplusplus lens pipeline.jpg]]

## Training the J<sup>++</sup> Matrix
TODO