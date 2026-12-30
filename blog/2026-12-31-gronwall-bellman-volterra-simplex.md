---
title: The exponential is hiding in the simplex
date: 2026-12-31
category: Analysis and differential inequalities
summary: A worked derivation of the Grönwall--Bellman inequality through Volterra iteration, ordered integration simplices and the exact resolvent bound.
tags: [Gronwall-Bellman, integral inequalities, Volterra operators, stability, nonlinear dynamics]
---

The familiar Grönwall estimate is often introduced as a clever integrating-factor trick. That proof is short and useful. I wanted to see something slightly different: why does an exponential appear even when the original inequality contains no exponential at all?

The answer is in the repeated integral. Each substitution adds one more time variable, and causality forces those variables to be ordered. The ordered region occupies exactly a `1/n!` fraction of the corresponding cube. The exponential series is already sitting there.

## 1. The basic inequality

Fix a finite interval $[0,T]$. Assume

- $u\in C([0,T])$ and $u(t)\geq 0$;
- $b\in L^1(0,T)$ and $b(t)\geq 0$ almost everywhere;
- $A\geq 0$;
- for every $t\in[0,T]$,

$$
u(t)\leq A+\int_0^t b(s)u(s)\,ds. \tag{1}$$

Write the accumulated gain as

$$B(t):=\int_0^t b(s)\,ds. \tag{2}$$

The claim is

$$\boxed{u(t)\leq A\exp(B(t)).} \tag{3}$$

Notice what is and is not being assumed. The coefficient $b$ may vary with time and need only be integrable. Its sign matters: $b\geq0$ lets us preserve the inequalities when we substitute one bound into another.

## 2. The operator hiding inside the inequality

Introduce the Volterra operator

$$(\mathcal Kf)(t):=\int_0^t b(s)f(s)\,ds. \tag{4}$$

Then (1) becomes the compact operator inequality

$$u\leq A\mathbf 1+\mathcal Ku. \tag{5}$$

Because $\mathcal K$ is positive, applying it to an inequality preserves its direction. Substitute (5) into its own right-hand side:

$$\begin{aligned}
u&\leq A\mathbf 1+\mathcal K(A\mathbf 1+\mathcal Ku)\\
 &=A(\mathbf 1+\mathcal K\mathbf 1)+\mathcal K^2u.
\end{aligned} \tag{6}$$

Do it again, and then again. After $n$ steps,

$$u(t)\leq A\sum_{j=0}^{n-1}(\mathcal K^j\mathbf 1)(t)+(\mathcal K^nu)(t). \tag{7}$$

This is the useful decomposition: a partial exponential series, plus a remainder that we still have to show vanishes.

## 3. Why the factorial appears

The first few iterates make the pattern visible:

$$\begin{aligned}
(\mathcal K\mathbf 1)(t)
 &=\int_0^t b(s_1)\,ds_1=B(t),\\[3pt]
(\mathcal K^2\mathbf 1)(t)
 &=\int_0^t\!\int_0^{s_1}
 b(s_1)b(s_2)\,ds_2\,ds_1,\\[3pt]
(\mathcal K^3\mathbf 1)(t)
 &=\int_{0\leq s_3\leq s_2\leq s_1\leq t}
 b(s_1)b(s_2)b(s_3)\,ds_3\,ds_2\,ds_1.
\end{aligned} \tag{8}$$

In general, Fubini's theorem gives

$$\begin{aligned}
(\mathcal K^n\mathbf 1)(t)
 &=\int_{0\leq s_n\leq\cdots\leq s_1\leq t}
    \prod_{j=1}^n b(s_j)\,ds_n\cdots ds_1.
\end{aligned} \tag{9}$$

Now compare two regions:

- the full cube $[0,t]^n$;
- the ordered simplex $0\leq s_n\leq\cdots\leq s_1\leq t$.

The integrand $\prod_{j=1}^n b(s_j)$ is symmetric in the variables. Apart from the diagonals, which have measure zero, the cube splits into $n!$ disjoint orderings of the same region. Each ordering therefore contributes the same amount. Consequently,

$$\begin{aligned}
(\mathcal K^n\mathbf 1)(t)
 &=\frac{1}{n!}\int_{[0,t]^n}\prod_{j=1}^n b(s_j)\,ds_1\cdots ds_n\\[3pt]
 &=\frac{1}{n!}\left(\int_0^t b(s)\,ds\right)^n\\[3pt]
 &=\frac{B(t)^n}{n!}.
\end{aligned} \tag{10}$$

That is the whole mechanism. It is not a mysterious property of differential equations: it is the measure of an ordered integration simplex.

[[ORDERED_SIMPLEX_3D]]

Drag the figure to change the viewpoint. The slider changes the time horizon $t$; the sample-point sliders are constrained so that $0\leq s_3\leq s_2\leq s_1\leq t$. Turn on the other five orderings to see how the six congruent chambers fill the cube $[0,t]^3$.

For $n=2$, the square $[0,t]^2$ is cut by the diagonal $s_2=s_1$. The two triangular halves exchange under swapping the variables, so they have equal integral. The ordered half contributes one half of the square integral. In $n$ dimensions, the same symmetry produces $1/n!$.

## 4. The remainder really disappears

The expansion (7) is not yet a proof until the final term is controlled. Since $u$ is continuous on a compact interval, it is bounded. Let

$$M:=\max_{0\leq s\leq T}u(s)<\infty. \tag{11}$$

Positivity of $\mathcal K$ and (10) imply

$$\begin{aligned}
0\leq(\mathcal K^nu)(t)
 &\leq M(\mathcal K^n\mathbf 1)(t)\\
 &=M\frac{B(t)^n}{n!}.
\end{aligned} \tag{12}$$

For fixed $t$, $B(t)<\infty$, and hence

$$\lim_{n\to\infty}M\frac{B(t)^n}{n!}=0. \tag{13}$$

Letting $n\to\infty$ in (7), and using (10), gives

$$\begin{aligned}
u(t)&\leq A\sum_{j=0}^{\infty}\frac{B(t)^j}{j!}\\
 &=A e^{B(t)}.
\end{aligned} \tag{14}$$

This proves (3). The inequality is sharp: equality holds for the comparison function $u_*(t)=A e^{B(t)}$, which satisfies $u_*(t)=A+\int_0^t b(s)u_*(s)\,ds$.

## 5. The Bellman version: let the initial envelope move

A common extension replaces the constant $A$ by a nonnegative, nondecreasing function $a(t)$:

$$u(t)\leq a(t)+\int_0^t b(s)u(s)\,ds. \tag{15}$$

Fix a time $t$. For every $s\leq t$, monotonicity gives $a(s)\leq a(t)$. Thus, on the whole interval $[0,t]$,

$$u(s)\leq a(t)+\int_0^s b(r)u(r)\,dr. \tag{16}$$

Apply the constant-envelope result on that interval, with $A=a(t)$. At the endpoint,

$$\boxed{u(t)\leq a(t)\exp\!\left(\int_0^t b(s)\,ds\right).} \tag{17}$$

The small trick is to freeze the moving envelope at the time at which we want the estimate. It is a useful example of a general proof habit: when a quantity is monotone, fix the endpoint before trying to estimate the entire preceding interval.

## 6. A sharper form when the forcing is not monotone

There is a more informative comparison when the additive term is an arbitrary nonnegative continuous function $g(t)$:

$$u(t)\leq g(t)+\int_0^t b(s)u(s)\,ds. \tag{18}$$

Set

$$z(t):=\int_0^t b(s)u(s)\,ds. \tag{19}$$

Then $z(0)=0$, $z$ is absolutely continuous, and almost everywhere

$$z'(t)=b(t)u(t)\leq b(t)\bigl(g(t)+z(t)\bigr). \tag{20}$$

Multiply by the integrating factor $e^{-B(t)}$:

$$\frac{d}{dt}\left(e^{-B(t)}z(t)\right)
 \leq e^{-B(t)}b(t)g(t). \tag{21}$$

Integrating from $0$ to $t$ and multiplying back by $e^{B(t)}$ gives

$$z(t)\leq\int_0^t b(s)g(s)
 \exp\!\left(\int_s^t b(r)\,dr\right)ds. \tag{22}$$

Substituting this into $u\leq g+z$ yields the resolvent estimate

$$\boxed{u(t)\leq g(t)+\int_0^t b(s)g(s)
 \exp\!\left(\int_s^t b(r)\,dr\right)ds.} \tag{23}$$

This keeps the history of the forcing instead of replacing all of it by its largest past value. If $g$ is nondecreasing, then $g(s)\leq g(t)$ and (23) reduces to the Bellman bound (17), because

$$g(t)+g(t)\int_0^t b(s)e^{B(t)-B(s)}ds=g(t)e^{B(t)}. \tag{24}$$

The equality in (24) follows by differentiating $e^{B(t)-B(s)}$ with respect to $s$.

## 7. The differential inequality is the same story in one line

For the constant-envelope case, define

$$v(t):=A+\int_0^t b(s)u(s)\,ds. \tag{25}$$

Then $u\leq v$, and almost everywhere

$$v'(t)=b(t)u(t)\leq b(t)v(t). \tag{26}$$

Therefore

$$\frac{d}{dt}\left(e^{-B(t)}v(t)\right)\leq0, \tag{27}$$

so $v(t)\leq A e^{B(t)}$ and hence $u(t)\leq A e^{B(t)}$. This is the integrating-factor proof. It is shorter; the Volterra proof explains where the exponential series comes from. I find it useful to keep both in view.

## 8. The discrete shadow: products before exponentials

There is a discrete version of the same mechanism. Let $c_j\geq0$ and suppose a nonnegative sequence satisfies

$$x_n\leq A+\sum_{j=0}^{n-1}c_jx_j. \tag{28}$$

Define the running product

$$P_0:=1,\qquad P_n:=\prod_{j=0}^{n-1}(1+c_j). \tag{29}$$

The key identity is a telescoping one:

$$P_{j+1}-P_j=c_jP_j. \tag{30}$$

An induction now gives $x_n\leq AP_n$. Indeed, assuming $x_j\leq AP_j$ for $j<n$,

$$\begin{aligned}
x_n&\leq A+A\sum_{j=0}^{n-1}c_jP_j\\
&=A+A\sum_{j=0}^{n-1}(P_{j+1}-P_j)\\
&=AP_n.
\end{aligned} \tag{31}$$

Finally, $1+c\leq e^c$ for $c\geq0$, so

$$\boxed{x_n\leq A\prod_{j=0}^{n-1}(1+c_j)
\leq A\exp\!\left(\sum_{j=0}^{n-1}c_j\right).} \tag{32}$$

The product is the discrete accumulated gain. The continuous expression $e^{\int b}$ is its natural limit when small gains are accumulated over finer time intervals.

## 9. Why control theory keeps meeting this inequality

Suppose two trajectories of a system satisfy a time-dependent Lipschitz estimate

$$\|f(t,x)-f(t,y)\|\leq L(t)\|x-y\|, \qquad L(t)\geq0. \tag{33}$$

If $e(t)=\|x(t)-y(t)\|$, the integral form of the dynamics gives, under the usual existence assumptions,

$$e(t)\leq e(0)+\int_0^t L(s)e(s)\,ds. \tag{34}$$

Thus

$$\boxed{e(t)\leq e(0)\exp\!\left(\int_0^t L(s)\,ds\right).} \tag{35}$$

The exponent is accumulated sensitivity, not simply a constant times elapsed time. If $L$ is constant, this becomes $e(0)e^{Lt}$. If the system is more sensitive during some portions of a trajectory than others, the integral records that variation.

With a persistent modelling or disturbance error $\delta(t)\geq0$, one often reaches

$$e(t)\leq e(0)+\int_0^t\bigl(L(s)e(s)+\delta(s)\bigr)ds. \tag{36}$$

Taking $g(t)=e(0)+\int_0^t\delta(s)ds$ in the nondecreasing Bellman form gives

$$e(t)\leq\left(e(0)+\int_0^t\delta(s)\,ds\right)
 \exp\!\left(\int_0^t L(s)\,ds\right). \tag{37}$$

This is a finite-horizon guarantee. It does not say that the error is small for all time: if the accumulated Lipschitz gain grows without bound, the estimate may become very conservative. The inequality is a comparison tool, not a claim of stability by itself.

## 10. What I want to remember

There are two complementary pictures:

1. **The analytic picture:** an auxiliary function and an integrating factor turn an integral inequality into a differential one.
2. **The geometric picture:** repeated Volterra substitution creates an ordered simplex, and its $1/n!$ factor sums to an exponential.

The second picture explains the first one's answer. Every extra interaction is integrated over a time that must precede the previous one. The order restriction contributes a factorial; the accumulated gain supplies the power. Together they make

$$1+B+\frac{B^2}{2!}+\frac{B^3}{3!}+\cdots=e^B. \tag{38}$$

That is the part of Grönwall--Bellman I find worth keeping in the margin: the exponential is not inserted into the argument. It is counted into existence by the ordered integrations. This is a worked study note on a classical estimate, not a claim of a new theorem.

---

*Conventions used here:* all inequalities are pointwise on a finite interval; integrals are Lebesgue integrals; differential inequalities involving absolutely continuous functions hold almost everywhere. The hypotheses above are stated for the versions of the comparison estimates used in this note, rather than as the most general possible formulations.
