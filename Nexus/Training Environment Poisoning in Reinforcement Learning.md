A type of [[Training-Time Poisoning Attacks|training-time poisoning attack]] where, unlike in [[Training Data Poisoning]] where we mess with the question or the ground truth, and unlike [[Reward Tampering]] where we mess with the reward function itself of our [[Reinforcement Learning]] setup, we mess with our environment (as in, for instance, changing what new state *s'* you land in if you are in state *s* and take action *a*, which will also then have an effect on how your reward is calculated and what the model ends up learning).

This can be done in RL to affect actions taken by our student model, or in [[Model Distillation]] to influence the trajectories of teacher.

TODO details
