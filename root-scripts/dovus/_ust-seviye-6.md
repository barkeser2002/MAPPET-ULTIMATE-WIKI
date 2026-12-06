# dovus.js — üst seviye kod

[← dovus.js](index.md) · [← Master](../../wiki.md)

Parça 6/8 · [önceki](_ust-seviye-5.md) · [sonraki](_ust-seviye-7.md)

```javascript
// Poza hareket veren küçük titreşim / yürüme modülatörleri
var MOD = {
    guard:        function (P, t) { var s = Math.sin(t * 0.3); P.ay += s * 0.25; P.bx += s * 0.8; },
    punchHit:     function (P, t) { P.rax += Math.sin(t * 3) * 2; P.bx += Math.sin(t * 3.4); },
    grab:         function (P, t) { var s = Math.sin(t * 2.6); P.lax += s * 2.5; P.bx += s * 1.5; },
    growl:        function (P, t) { P.bx += Math.sin(t * 2.2) * 1.5; P.hx += Math.sin(t * 2.0) * 2; P.rax += Math.sin(t * 2.4) * 3; },
    beckon:       function (P, t) { P.lax += Math.sin(t * 0.9) * 14; P.hx += Math.sin(t * 0.45) * 2; },
    sprint:       function (P, t) { var s = Math.sin(t * 1.6); P.rlx = 56 * s; P.llx = -56 * s; P.rax = -70 * s; P.lax = 70 * s; },
    walkMenace:   function (P, t) { var s = Math.sin(t * 0.45); P.rlx = 26 * s; P.llx = -26 * s; P.rax += -18 * s; P.lax += 18 * s; P.ay += Math.abs(s) * -0.4; },
    walkCalm:     function (P, t) { var s = Math.sin(t * 0.5); P.rlx = 24 * s; P.llx = -24 * s; P.rax += -12 * s; P.lax += 12 * s; },
    taunt:        function (P, t) { P.bx += Math.sin(t * 0.5) * 2; P.hx += Math.sin(t * 0.3) * 2; },
    stompHit:     function (P, t) { P.bx += Math.sin(t * 2.5) * 2; },
    tumble:       function (P, t) { P.arx = -(((t - 228) * 36) % 360); },
    tumble2:      function (P, t) { P.arx = -(((t - 349) * 42) % 360); },
    spinKick:     function (P, t) { P.llx += Math.sin(t) * 2; },
    halfUp:       function (P, t) { P.bx += Math.sin(t * 0.7) * 3; P.hx += Math.sin(t * 0.5) * 3; },
    staggerStand: function (P, t) { P.bx += Math.sin(t * 0.22) * 5; P.hx += Math.sin(t * 0.17) * 4; P.rax += Math.sin(t * 0.3) * 5; },
```
