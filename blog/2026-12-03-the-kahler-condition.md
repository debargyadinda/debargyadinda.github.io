---
title: The Kähler Condition
date: 2026-12-31
category: Riemannian and Hermitian geometry
summary: The Kähler condition, derived.
tags: [Riemannian geometry, Hermitian geometry, Kähler geometry, complex structures]
---

$$
(M,J,g)\ 	ext{Hermitian},\qquad
\nabla=\nabla^{\mathrm{LC}}(g),\qquad
\omega(X,Y)=g(JX,Y),\qquad
\boxed{d\omega=0\Longleftrightarrow\nabla J=0.}
$$

$$
\begin{aligned}
(\nabla_X\omega)(Y,Z)
={}&X\bigl(g(JY,Z)\bigr)
-g(J\nabla_XY,Z)-g(JY,\nabla_XZ)\\
={}&g((\nabla_XJ)Y,Z).
\end{aligned}
\tag{1}
$$

$$
\begin{aligned}
d\omega(X,Y,Z)
={}&(\nabla_X\omega)(Y,Z)
 +(\nabla_Y\omega)(Z,X)
 +(\nabla_Z\omega)(X,Y)\\
={}&g((\nabla_XJ)Y,Z)
 +g((\nabla_YJ)Z,X)
 +g((\nabla_ZJ)X,Y).
\end{aligned}
\tag{2}
$$

$$
\nabla J=0\quad\Longrightarrow\quad d\omega=0.
\tag{3}
$$

$$
\partial_i=\frac{\partial}{\partial z^i},\qquad
\partial_{\bar j}=\frac{\partial}{\partial\bar z^j},\qquad
 g_{i\bar j}=g_{\mathbb C}(\partial_i,\partial_{\bar j}).
$$

$$
\begin{gathered}
J\partial_i=i\partial_i,\qquad
J\partial_{\bar j}=-i\partial_{\bar j},\\
g_{\mathbb C}(\partial_i,\partial_j)=0,\qquad
g_{\mathbb C}(\partial_{\bar i},\partial_{\bar j})=0,\\
g_{\mathbb C}(\partial_i,\partial_{\bar j})=g_{i\bar j},\qquad
g_{i\bar j}=\overline{g_{j\bar i}}.
\end{gathered}
\tag{4}
$$

$$
\omega=i g_{i\bar j}\,dz^i\wedge d\bar z^j.
\tag{5}
$$

$$
\begin{aligned}
d\omega={}&i(\partial_k g_{i\bar j})
 dz^k\wedge dz^i\wedge d\bar z^j\\
&+i(\partial_{\bar k}g_{i\bar j})
 d\bar z^k\wedge dz^i\wedge d\bar z^j.
\end{aligned}
\tag{6}
$$

$$
\begin{aligned}
(d\omega)^{2,1}
={}&\frac{i}{2}
 (\partial_k g_{i\bar j}-\partial_i g_{k\bar j})
 dz^k\wedge dz^i\wedge d\bar z^j,\\[3pt]
(d\omega)^{1,2}
={}&-\frac{i}{2}
 (\partial_{\bar k}g_{i\bar j}-\partial_{\bar j}g_{i\bar k})
 dz^i\wedge d\bar z^k\wedge d\bar z^j.
\end{aligned}
\tag{7}
$$

$$
\begin{aligned}
d\omega=0
\quad\Longleftrightarrow\quad
&\partial_k g_{i\bar j}=\partial_i g_{k\bar j},\\
&\partial_{\bar k}g_{i\bar j}
 =\partial_{\bar j}g_{i\bar k}.
\end{aligned}
\tag{8}
$$

$$
\partial_i g_{j\bar k}=\partial_j g_{i\bar k}
\qquad\forall i,j,k.
\tag{9}
$$

$$
2g_{\mathbb C}(\nabla_XY,Z)
=Xg_{\mathbb C}(Y,Z)
+Yg_{\mathbb C}(Z,X)
-Zg_{\mathbb C}(X,Y).
\tag{10}
$$

$$
\begin{aligned}
2g_{\mathbb C}(\nabla_{\partial_k}\partial_i,\partial_j)
&=\partial_k g_{ij}+\partial_i g_{jk}-\partial_j g_{ki}\\
&=0,
\end{aligned}
\qquad
\nabla_{\partial_k}\partial_i\in T^{1,0}M.
\tag{11}
$$

$$
\begin{aligned}
2g_{\mathbb C}(\nabla_{\partial_{\bar k}}\partial_i,\partial_j)
&=\partial_{\bar k}g_{ij}
 +\partial_i g_{j\bar k}-\partial_j g_{\bar k i}\\
&=\partial_i g_{j\bar k}-\partial_j g_{i\bar k}.
\end{aligned}
\tag{12}
$$

$$
\nabla_{\partial_{\bar k}}\partial_i
=A^p_{i\bar k}\partial_p
+B^{\bar q}_{i\bar k}\partial_{\bar q}.
\tag{13}
$$

$$
\begin{aligned}
g_{\mathbb C}(\nabla_{\partial_{\bar k}}\partial_i,\partial_j)
&=B^{\bar q}_{i\bar k}g_{j\bar q},\\
B^{\bar q}_{i\bar k}=0\quad\forall q
&\Longleftrightarrow
\partial_i g_{j\bar k}=\partial_j g_{i\bar k}\quad\forall j.
\end{aligned}
\tag{14}
$$

$$
\begin{aligned}
(\nabla_{\partial_{\bar k}}J)\partial_i
&=\nabla_{\partial_{\bar k}}(i\partial_i)
 -J\nabla_{\partial_{\bar k}}\partial_i\\
&=2iB^{\bar q}_{i\bar k}\partial_{\bar q}.
\end{aligned}
\tag{15}
$$

$$
(8),(9),(11),(14),(15)
\quad\Longrightarrow\quad\nabla J=0.
$$

$$
\boxed{d\omega=0\quad\Longleftrightarrow\quad\nabla J=0.}
$$

$$
\begin{aligned}
2g_{\mathbb C}(\nabla_{\partial_{\bar i}}\partial_j,
\partial_k)
&=\partial_j g_{k\bar i}-\partial_k g_{j\bar i}=0,\\
2g_{\mathbb C}(\nabla_{\partial_{\bar i}}\partial_j,
\partial_{\bar k})
&=\partial_{\bar i}g_{j\bar k}
 -\partial_{\bar k}g_{j\bar i}=0.
\end{aligned}
\tag{16}
$$

$$
\nabla_{\partial_{\bar i}}\partial_j=0,
\qquad
\nabla_{\partial_i}\partial_{\bar j}=0.
\tag{17}
$$

$$
\begin{aligned}
2g_{\mathbb C}(\nabla_{\partial_i}\partial_j,
\partial_{\bar\ell})
&=\partial_i g_{j\bar\ell}
 +\partial_j g_{i\bar\ell}\\
&=2\partial_i g_{j\bar\ell}.
\end{aligned}
\tag{18}
$$

$$
\nabla_{\partial_i}\partial_j
=\Gamma^k_{ij}\partial_k,
\qquad
\Gamma^k_{ij}=g^{k\bar\ell}\partial_i g_{j\bar\ell},
\qquad
\Gamma^k_{ij}=\Gamma^k_{ji}.
\tag{19}
$$

$$
\nabla_{\partial_{\bar i}}\partial_{\bar j}
=\overline{\Gamma^k_{ij}}\,\partial_{\bar k}.
\tag{20}
$$
