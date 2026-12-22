# simbiyotkubbe.js — hudMesaji() (satır 612)

[← simbiyotkubbe.js](index.md) · [← Master](../../wiki.md)

```javascript
function hudMesaji(p, st, gecen, bitis, now)
{
    var kalan = bitis > 0 ? " " + SS + "7\u2022 " + SS + "f" + mmss((bitis - now) / 1000) + " kald\u0131" : "";

    try { p.sendActionBar(SS + "b\u2744 " + sicaklik(gecen) + "\u00b0C  " + SS + "5\u2620 Simbiyot Kubbe" + kalan); } catch (err) { }
}
```
