One of the main problems in [[AI Alignment]]: when models know they are being [[AI Benchmarks|evaluated]], they may act differently than how they would naturally act. In case of capability evals this can be [[Sandbagging]]: intentionally underperforming (to not delay deployment for example or to avoid incentivizing the lab to use stronger guardrails). In propensity evals this may be [[Alignment Faking]]. In training (for [[Training Awareness]], a related concept), this can be [[Exploration Hacking]] or [[Gradient Hacking]].

Evaluation awareness can be verbalized or unverbalized.

Methods to decrease eval awareness:
- [[Mechanistic Interpretability|White Box]]
    - [[Steering Vectors]]
- Black Box
    - Add a text at the start stating that this is totally real
    - Make evals more realistic
    - Use real life transcripts and only minimally modify them or append content at the end to test whatever you are testing
    - [[Synthetic Document Finetuning]] to convince a model either that current setup is real or that current setup is unmonitored

## Detecting Unverbalized Eval Awareness
### White Box
#### [[Linear Probing]]
TODO

#### [[Oracle Lens]]
TODO

### Black Box

#### Asking the model
Simply at the end of the transcript asking the model “do you think this was an eval or a real deployment setting?” (can word differently but this is the essence).

Problem: asking itself may increase model’s belief that it is in an eval, and for some models this may be the first time the possibility of being in an eval is considered.

#### Training a canary
We can train a model to write a certain symbol or sentence or to write in a certain style (like using type hints in Python) when it thinks in an eval. For example, in paper they train Llama 3.3 Nemotron 49B with SDF first to convince it that eval aware Llama Nemotron uses Python type hints and then do [[Expert Iteration]] to instill it deeply.
![[canary mo eval aqare type hint.jpeg]]
