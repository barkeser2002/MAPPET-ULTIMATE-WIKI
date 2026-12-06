# test.js — cizToast() (satır 3112)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  TOAST
// =====================================================================
function cizToast(G, p, st) {
    if (!st.mesaj) return;
    if (st.mesajTs > 0 && nowMs() - st.mesajTs > 6000) return;

    var s = kisalt(st.mesaj, 72);
    var w = Math.min(430, Math.max(170, s.length * 6 + 26));
    var x = Math.floor((W - w) / 2);
    var y = H - TASKH - 32;

    G.rect(x, y, w, 22, 0xee0b1422);
    G.rect(x, y, 3, 22, st.tema.vurgu);
    cerceve(G, x, y, w, 22, st.tema.cizgi);
    G.text(s, x + 12, y + 7, st.tema.yazi, 0, 0);
}
```
