## When does a geodesic stop being shortest?

The Grushin plane is spanned by $X=\partial_x$ and $Y=x\,\partial_y$. On the line $x=0$ the second field vanishes, so you cannot move vertically there directly. You still get there, because $[X,Y]=\partial_y$.

The Hamiltonian is $H=\tfrac12(p_x^2+x^2p_y^2)$. Since $y$ is absent from it, $p_y=c$ is conserved and $x$ is a harmonic oscillator. From the origin, with unit speed and $c>0$, writing $u=ct$:

$$x=\pm\frac{\sin u}{c},\qquad y=\frac{2u-\sin 2u}{4c^2}.$$

The two signs are mirror images, and they meet again at $u=\pi$. Past that meeting neither one is shortest.

A conjugate point is a different thing: the endpoint map in $(t,c)$ loses rank. Its Jacobian works out to

$$\det\frac{\partial(x,y)}{\partial(t,c)}=\pm\frac{\sin u-u\cos u}{c^3},$$

which first vanishes at $\tan u=u$, $u\approx 4.49$. So from the origin, symmetry gets there before the Jacobian does.

Now make it radially symmetric in $\mathbb R^3$, with fields $\partial_x,\partial_y,f(r)\partial_z$. Angular momentum $K$ and vertical momentum $w$ are conserved, and the radius oscillates like an orbit in a central force. Over one radial period the path turns by an angle $\Omega(K,w)$, which tends to $\pi$ as $w\to0$: nearly a straight line passing the axis.

What I find striking is that from a point off the axis, the symmetric meeting time need not be where minimality is first lost. The Jacobian can vanish earlier, and whether it does depends on how $\Omega$ and the height gain vary with $(K,w)$. A question about optimality becomes a question about the sign of a $2\times2$ determinant.

*Reading: M. Albert, Optimal synthesis in a radially symmetric Grushin space, arXiv:2604.04201; Agrachev, Barilari and Boscain, A Comprehensive Introduction to Sub-Riemannian Geometry.*
