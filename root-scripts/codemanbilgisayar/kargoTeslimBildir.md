# codemanbilgisayar.js — kargoTeslimBildir() (satır 1139)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function kargoTeslimBildir(m, alanL) {
    try {
        if (!m.ref || !m.kimL) return;
        var kutu = kutuAl(m.kimL);
        var g = mailBul(kutu, m.ref);
        if (!g || !g.kargo) return;
        g.kargo.alindi = true;
        g.kargo.alan = alanL;
        kutuYaz(m.kimL, kutu);
    } catch (e) {}
}
```
