# doom.js — secimHudAc() (satır 2482)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function secimHudAc(p, r)
{
    r.secimAcik = false;
    r.secimSon = "";

    if (!CFG.cubuk || !CFG.secimSahne || !hudIstek(p)) return;

    try { r.secimAcik = p.setupHUD(CFG.secimSahne) !== false; } catch (err) { r.secimAcik = false; }

    secimHudGuncelle(p, r, true);
}
```
