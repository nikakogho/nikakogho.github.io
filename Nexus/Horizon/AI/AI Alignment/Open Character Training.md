Open-source implementation of [[Character Training]] from [[Nathan Lambert]], [[Evan Hubinger]], etc introduced in [Nov 2025](https://arxiv.org/pdf/2511.01689).

Steps
![[open character training pipeline.png]]
0. Creating the constitution
1. Generating data with constitution and assembling in pairs for [[Model Distillation]] [[DPO]]. Teacher model with constitution creates chosen examples, student model without constitution makes rejected examples
2. DPO
3. Generating self-reflection data, on-policy, prompted with constitution in context
4. [[Supervised Fine-Tuning (SFT)]] on this data

They find that character training makes models more robust to [[Jailbreak Prompting|jailbreak prompting]], to [[Prefill Attack|prefill attacks]], implants traits more deeply and is more coherent than getting similar behavior with system prompting or [[Steering Vectors|activation steering]], all without degrading capabilities.