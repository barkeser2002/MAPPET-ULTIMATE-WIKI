# doom.js — hudKapat() (satır 730)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function hudKapat(p, r)
{
    if (r.hudAcik)
    {
        try { p.closeHUD(CFG.hudSahne); } catch (err) {}
    }

    r.hudAcik = false;
    r.hudSon = "";
}
```
