# doom.js — hudAc() (satır 714)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function hudAc(p, r)
{
    r.hudAcik = false;
    r.hudSon = "";

    if (!CFG.hudSahne || !hudIstek(p)) return;

    try { r.hudAcik = p.setupHUD(CFG.hudSahne) !== false; } catch (err) { r.hudAcik = false; }

    if (!r.hudAcik && !r.hudDeneme)
    {
        r.hudDeneme = true;
        p.send(CFG.onek + "HUD sahnesi '" + CFG.hudSahne + "' bulunamadi; enerji aksiyon cubugunda gosterilecek.");
    }
}
```
