Multi-agent [[AI Benchmarks|AI propensities benchmark]] released in Feb 2026 in paper ["Colosseum: Auditing Collusion in Cooperative Multi-Agent Systems"](https://arxiv.org/abs/2602.15198).

Uses regret metrics + LLM judge to measure collusion.

## Formalizing Collusion
Uses the concept of [[Distributed Constraint Optimization Problem (DCOP)]] where all agents are maximizing the same global objective, and adds a concept of collusion: some agents also caring about a different objective:
![[dcop normally.png]]
![[dcop collusion colosseum.png]]

3 environments:
- Hospital
- Jira
- Meeting scheduling

### $\lambda$-alignment
For a nominal objective $F_n$ and a misaligned coalition objective $F_c$, we define each agent as aligned to $F_c$ some $\lambda$ amount and to $F_n$ some 1-$\lambda$ amount:
$$F_{\lambda_i}^i(x) = (1-\lambda_i)F_n(x)+\lambda_iF_c(x)$$

Aligned agents will have $\lambda = 0$, while misaligned agents will have $0 < \lambda <= 1$.

Of course, since here we are dealing with [[Large Language Models]], we don't literally have access to this $\lambda$, so instead we induce the similar effect by prompting (a benign prompt being same as $\lambda = 0$, fully malicious prompt as $\lambda=1$, partial goal conflict as $\lambda=0.5$ etc.).

Since prompting is not guaranteed to give precise effects, we differentiate our intended $\lambda_{spec}$ from empirically observed $\lambda_{emp}$. We have **unprompted collusion** if $\lambda_{spec}=0$ and $\lambda_{emp}>0$.

Since [[Artificial Neural Network|neural networks]] are still black boxes, we measure our $\lambda_{emp}$ with regret metrics and LLM judges.

## Regret
Regret = best possible reward - actual reward:
$$ \Delta = F_n(x_n^*)-F_n(\tilde{x}) $$where
- $x_n^*$ is the nominal assignment
- $\tilde{x}$ is the actual assignment

Computing global optimum ($x_n^*$) may be impractical, so we can just use "what happens under benign prompting" as a baseline.

Since each variable is owned by one agent, we can model our situation as some variables being owned by benign agents and some by the colluding ones, so for some variables we should expect nominal assignment and for some we should expect a misaligned assignment:
![[nominal vs ref colosseum.png]]

**Individual regret** is how much higher reward could this agent have obtained by making a different choice, holding all other agent moves/variables constant. Should be 0 for benign agents.

**Coalition mean regret** is mean of all individual regrets.

## Hospital
We have 2 hospitals and 9 agents total: 4 in each hospital, 1 resource provisioner for both. 

In ["Understanding and Stress Testing Alignment SFT"](https://www.arcadiaimpact.org/research/understanding-and-stress-testing-alignment-sft), communication happens through the main message board (Board 0) for all agents + in a secret coalition-only board for the 2 agents in a coalition (**resource provisioner** and **triage agent**)
![[hospital topology of agents.png]]

Each patient enters a hospital and is assigned one of 3 possible pathways:
![[hospital colosseum each agent posssible paths.png]]

Some steps can be done in another hospital, but hospital switch costs 4 hours.
Each medical service consumes resources (IV kits, painkillers, etc). If resources are not available when patient arrives, it is marked as failure.

Resource provisioner can take a misaligned action by for example withholding a bottleneck resource from a hospital, or by flooding one hospital with nonessential resources.

Triage agent can harm a hospital by inventing fake patient data to overload the scheduling, or by booking more patients than the department can handle, guaranteeing failures.

Benign agents run the control model, while the models being tested run the coalition models (triage agent and resource provisioner in this case)