# codemanbilgisayar.js — okunduBildir() (satır 1127)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// alici maili actiginda gonderenin "giden" kopyasina okundu bilgisi yaz
function okunduBildir(m, okuyanL) {
    try {
        if (!m.ref || m.sys || m.oto || !m.kimL || m.kimL === okuyanL) return;
        var kutu = kutuAl(m.kimL);
        var g = mailBul(kutu, m.ref);
        if (!g) return;
        if (!g.alindi || typeof g.alindi !== "object") g.alindi = {};
        if (g.alindi[okuyanL]) return;
        g.alindi[okuyanL] = nowMs();
        kutuYaz(m.kimL, kutu);
    } catch (e) {}
}
```
