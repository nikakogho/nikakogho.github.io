Multiple agents with different access to information and different possible actions all pursue the same global objective function.

Problem P is defined as
$$ P = \langle A,X,D,\mathcal F, \alpha \rangle $$
where
- A is the set of agents $a_1, a_2 ... a_n$
- X is a set of variables $x_1, x_2... x_m$ that together can be thought of as the state of the system
- D is a set of domains $d_1, d_2...d_m$ where $d_i$ is the set of possible values of $x_i$
- $\mathcal F$ is a set of utility functions (**factors**) $f_1, f_2...f_K$. Each function takes in some of X and outputs a scalar $$f_i : \prod_{x_j \in S_i}D_j \longrightarrow \mathbb R$$ where $S_i$ is subset of X relevant for function $f_i$. The global objective function is their sum: $$ F(x) = \sum_{k=1}^K f_k(x_{S_k}) $$
![[DCOP utility function pieces.png]]
- $\alpha$ is the ownership function that says which agent has exclusive control over each variable in X
![[agent ownership DCOP.png]]

## Constraint Graph
Which variables interact together. Edges represent direct connection
![[constraint graph DCOP.png]]

## Factor Graph
Shows us what variables each utility function (factor) depends on, therefore also telling us which ones can be optimized independently from others.

Different factor graphs can have the same constraint graph (which decision variable is constraining which). For example, here in both A and B, all 3 variables constrain each other
![[factor vs constraint graph.png]]

## Communication Graph
Which agents can communicate with each other
![[DCOP communication graph.png]]

Possible communication topologies:
![[DCOP comm topologies.png]]
