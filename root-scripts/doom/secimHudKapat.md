# doom.js — secimHudKapat() (satır 2494)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function secimHudKapat(p, r)
{
    if (r && r.secimAcik)
    {
        try { p.closeHUD(CFG.secimSahne); } catch (err) {}
    }

    if (r) { r.secimAcik = false; r.secimSon = ""; }
}
```
