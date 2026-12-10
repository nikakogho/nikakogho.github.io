We have a teacher model and a student model. Teacher is typically a larger model (mostly, unless we are dealing with **self-distillation**). Student model learns by imitating the teacher's outputs (either sharp answers or logits).

Idea is that maybe the teacher went through some super expensive training, possibly even including [[Reinforcement Learning]] where correct distribution was not available and training signal was much more sparse, but the student just has to do [[Supervised Learning]] on teacher's outputs and so attain a similar performance much more cheaply, and on a smaller, cheaper/faster architecture.

Another intuition is also that if we have access to teacher's logits and not just the final answer, then we can extract [[Dark Knowledge In Neural Networks|dark knowledge]] from the teacher model.

Chinese labs often use this to train smaller [[Large Language Models|LLMs]] that perform on a competitive level to giant American models.

## Self-Distillation
Special case where a model trains on its own outputs to refine its performance. Idea being that maybe its scattered representations can be cleaned up and it can boost performance.

### Born Again Neural Networks
Introduced [here](https://arxiv.org/abs/1805.04770), idea is to start with a teacher model at generation 0 and train generation n+1 from outputs of generation n, where model architecture is always same and it's just weights changing. This improves performance for a while, but eventually plateaus and then degrades if pushed past generation 4 or so.

## On-Policy Distillation
In typical (off-policy) distillation, student tries to guess each move in teacher's rollout / static data.
In OPD, student generates its own rollout and teacher gives what it would do on each step, which gets used to calculate loss.

### On-Policy Self Distillation
Teacher is student model with added text in prompt that gives hint/feedback to do better, and that is used as target we calculate loss against in this OPD.

## [[Context Distillation]]
Training a model to answer prompt X how it would have answered prompt C+X for some context C

## Specialist Distillation
When teacher is trained in a narrow domain (coding, bio, etc)

## Multi-Teacher Off-Policy Distillation
Multiple teachers (likely each a specialist) generate rollouts, then they are shuffled and this data is used for supervised distillation.

Teachers can be entirely different models, or sometimes they can be specialists created from the student (because it’s faster to do many RL runs in parallel and then combine them with supervised distillation than to do the RL runs directly sequentially on the student)
![[multi teacher off policy distillation rl sft.jpeg]]
