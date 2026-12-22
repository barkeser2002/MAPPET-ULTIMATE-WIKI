# spawn.js — aura() (satır 399)

[← spawn.js](index.md) · [← Master](../../wiki.md)

```javascript
function aura(c)
{
    try
    {
        var p = oyuncuAl(c);

        if (p === null) return;

        if (!kullanabilirMi(p)) { mesaj(p, "Bu g\u00fcc\u00fc kullanma yetkin yok."); return; }

        if (auraAcik(p.getStates())) auraKapat(c, p);
        else auraAc(c, p);
    }
    catch (err) { hataGoster(c, "aura", err); }
}
```
