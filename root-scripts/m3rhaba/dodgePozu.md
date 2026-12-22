# m3rhaba.js — dodgePozu() (satır 427)

[← m3rhaba.js](index.md) · [← Master](../../wiki.md)

```javascript
function dodgePozu(frame, yon) {
    var Z = bosPoz();
    var A = bosPoz();
    var B = bosPoz();

    Z.tb = 1;
    A.tb = 1;
    B.tb = 1;

    A.ay = -1.5;
    A.arx = 13;
    A.arz = -15 * yon;
    A.bz = -7 * yon;
    A.hz = 6 * yon;
    A.rax = -20;
    A.lax = 25;
    A.raz = 16;
    A.laz = 20;
    A.rlx = 18;
    A.llx = -12;

    B.ay = -4.8;
    B.arx = 25;
    B.arz = 43 * yon;

    B.bx = 8;
    B.by = 13 * yon;
    B.bz = -22 * yon;

    B.hx = -12;
    B.hy = -10 * yon;
    B.hz = -18 * yon;

    B.rax = -62;
    B.ray = 22 * yon;
    B.raz = 32;

    B.lax = 55;
    B.lay = -18 * yon;
    B.laz = 42;

    B.rlx = 42;
    B.rlz = -18 * yon;

    B.llx = -30;
    B.llz = 20 * yon;

    var t = frame / Math.max(1, CONFIG.animasyonTick - 1);
    var P;

    if (t < 0.18) {
        P = pozKarisim(Z, A, yumusat(t / 0.18));
    }
    else if (t < 0.55) {
        P = pozKarisim(
            A,
            B,
            yumusat((t - 0.18) / 0.37)
        );
    }
    else if (t < 0.72) {
        P = B;
    }
    else {
        P = pozKarisim(
            B,
            Z,
            yumusat((t - 0.72) / 0.28)
        );
    }

    P.tb = 1;

    return P;
}
```
