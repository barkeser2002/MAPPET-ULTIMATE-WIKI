# doom.js — hudKapat() (satır 1047)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function hudKapat(p, r)
{
    if (r.hudAcik && r.hudSahne)
    {
        try { p.closeHUD(r.hudSahne); } catch (err) {}
    }

    r.hudAcik = false;
    r.hudSon = "";
}
```
