[[Neuroscience]] for [[AI]].
Part of [[Explainable AI]] that aims to take any existing [[Artificial Neural Network|neural network]] and figure out or change part or all of its logic.
Relevant for [[AI Alignment]].

Created by [[Chris Olah]] (mechanistic interpretability lead at [[Anthropic]]) during his time at [[OpenAI]], originally on [[Convolutional Neural Network|CNNs]].

In 2021 the field moved to analyzing LLMs, started with the paper [Mathematical Framework For Transformer Circuits](https://transformer-circuits.pub/2021/framework/index.html) 2021 at Anthropic. Neel Nanda discusses that paper in [this video](https://m.youtube.com/watch?v=KV5gbOmHbjU).

Anthropic discusses it [here](https://www.anthropic.com/research/interpretability-dreams)

[[Neel Nanda]] ([[DeepMind]] Mechanistic Interpretability lead, former student of Chris Olah) teaches it [here](https://docs.google.com/document/d/1p-ggQV3vVWIQuCccXEl1fD0thJOgXimlbBpGk6FI32I/edit?pli=1&tab=t.0#heading=h.y0ohi6l5z9qn) and made [[TransformerLens]] as an open-source tool for making mech interp easy.

## Ways
- Dictionary Learning
	- [[Sparse Autoencoder]] (SAE) - decode meaning of concept in 1 layer of multi-layer [[Perceptron]]. Idea is that typically each neuron stores multiple ideas in overlapping manner since there's more concepts than dimensions in the residual stream vector so ideas get crammed and become less understandable. Sparse Autoencoders try to unscramble the neuron so we can see what ideas it's made of. Since it involves manual unscrambling, this method is **read-only**, it **can't alter the network**
	- [[Crosscoder]] - take 2 models and find same and different features in them
	- [[Transcoder]] - replaces MLP so that based on layer n it predicts activations of next layers
- [[Circuit Analysis]]
- [[Feature Visualization]]
- Probing
	- [[Linear Probing]]
	- [[Concept-Based Probing]]
- Attribution Methods for Mechanism Discovery
- [[Steering Vectors]]
- [[Logit Lens]]
- [[Tuned Lens]]
- [[J-Lens]]
    - [[Template Lens]]
    - [[Oracle Lens]]
    - [[J++ Lens]]
    - [[R-Lens]]
- [[Activation Oracles]]
- [[Natural Language Autoencoders]]
- [[Activation Patching]]

## Problematic Concepts
- Polysemanticity - single neuron in network can mean different things (features)
	- Opposite of monosemanticity
	- Meant to be solved with SAEs
- Superposition - more features than dimensions of [[Embedding Space]] due to using non-orthogonal basis vectors

## Work
- DeepMind
	- Led by [[Neel Nanda]]
	- Members:
		- [[Senthooran Rajamanoharan]]
		- [[Lewis Smith]]
		- [[János Kramár]]
	- Former members
		- [[Callum McDougall]] (created [[ARENA]])
		- [[Josh Engels]]
		- [[Bilal Chughtai]]
- Anthropic
	- Led by Chris Olah, founder of mechanistic interpretability
	- Members:
		- [[Daniel Mossing]], former head of mech interp at OpenAI
		- [[Tom Henighan]] - key contributor of Circuits research, often co-authors with Chris Olah
- OpenAI
	- Led by [[Leo Gao]]
	- Pursuing [ambitious interpretability](https://www.lesswrong.com/posts/Hy6PX43HGgmfiTaKu/an-ambitious-vision-for-interpretability)
- [[GoodFire]] - ambitious interpretability

## Interesting Findings
- In Transformers
	- Steering Vectors
		- [Refusal vector](https://arxiv.org/abs/2406.11717)
		- [Persona Vectors](https://www.anthropic.com/research/persona-vectors)
		- [Assistant Axis](https://www.anthropic.com/research/assistant-axis)
		- [Emotion Vectors](https://www.anthropic.com/research/emotion-concepts-function)
	- [[Grokking]] with modular addition
	- [[Induction Heads]]
	- [[Indirect Object Identification]]
	- [[Persona Selection Model]]
- In Vision Models
	- [[Feature Visualization]]
	- [[High-Low Frequency Detectors]]
