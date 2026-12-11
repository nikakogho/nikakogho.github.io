A [[Mechanistic Interpretability]] technique, variant of [[J-Lens]] where instead of getting logits for each possible token, we get scores for each predefined phrase.

For layer *l* at token *t*, residual stream $h_{l,t}$ is applied a template matrix $T_l$:
![[t lens pipeline.png]]

Template matrix is made of *M* template rows, each d<sub>embed</sub> long.
Each row is a vector corresponding to a direction for a predefined concept/phrase.
![[template matrix t lens.png]]

## Calculating Template Rows
0. We first choose *M* words/phrases based on what we care about and then create a template row for each.
1. We then generate a few hundred passages that lead into this word/phrase, as varied across scenarios, writing style, etc as possible so that we try our best to get them to only have "leads into this word/phrase" in common and nothing else
2. We run each passage into our model, take the residual stream vector at layer *l* for the last token of the passage
3. We calculate a background mean $h_{mean}$ to be average of all passage vectors across all template rows
4. We average out the vectors of this passage to get $h_{row\ average}$
5. Centering: we subtract background mean from our averaged vector. Let's call this delta, $\Delta$
6. Covariance weighting: $$t_{blackmail} = (\Sigma _l + \lambda I)^{-1}\Delta$$ where $\Sigma _l$ is the [[Covariance]] matrix and $\lambda$ is some scalar number to cap how much the template can amplify a low variance direction
![[template row t lens full pipeline.png]]
