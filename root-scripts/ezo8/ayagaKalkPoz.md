# ezo8.js — ayagaKalkPoz() (satır 898)

[← ezo8.js](index.md) · [← Master](../../wiki.md)

```javascript
function ayagaKalkPoz(t) {
    var sit = oturmaPozu(0);
    var stand = bosPoz();

    var P = pozKarisim(sit, stand, yumusat(t));

    // Ayağa kalkarken ellerden destek alır.

    var support = Math.sin(t * Math.PI);

    P.rax = 52 - support * 20;
    P.lax = 52 - support * 20;

    P.bx = -12 * (1 - yumusat(t));
    P.ay = -3.2 * (1 - yumusat(t));

    P.rlx = 82 * (1 - yumusat(t));
    P.llx = 82 * (1 - yumusat(t));

    P.tb = 1;

    return P;
}
```
