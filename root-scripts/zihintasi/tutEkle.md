# zihintasi.js — tutEkle() (satır 425)

[← zihintasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function tutEkle(c, p, h, mod, sureSn)
{
    var l = tutOku(p);
    var u = String(h.getUniqueId());
    var i;

    for (i = 0; i < l.length; i++) if (l[i].u === u) { mesaj(p, h.getName() + " zaten zihnin etkisinde."); return null; }

    if (l.length >= AYAR.maxTutma) { mesaj(p, "En fazla " + AYAR.maxTutma + " zihin ayn\u0131 anda etkilenebilir."); return null; }

    var op = p.getPosition();
    var rec = { u: u, n: String(h.getName()), m: mod, t0: simdi(), bit: simdi() + sureSn * 1000, px: op.x, pz: op.z, lt: 0 };

    l.push(rec);
    tutYaz(p, l);

    return rec;
}
```
