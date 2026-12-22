# amasyalienerjiisini.js — hud() (satır 617)

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

```javascript
function hud(p, st, mkSay)
{
    var ks = kalkanDurumu(st);
    var kt = ks === 1 ? " " + SS + "3\u25c6 " + Math.round(num(st, "eb_sp", 0)) + "%" : (ks === 2 ? " " + SS + "c\u25c6 K\u0130R\u0130K" : "");

    try { p.sendActionBar(SS + "b\u26a1 " + Math.floor(enerjiOku(st)) + kt + (mkSay > 0 ? "  " + SS + "e\u25ce " + mkSay + "/" + AYAR.maxIsaret : "")); } catch (err) { }
}
```
