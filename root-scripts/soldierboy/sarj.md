# soldierboy.js — sarj() (satır 505)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  GIRIS NOKTALARI
// ---------------------------------------------------------------------
function sarj(c)
{
    try
    {
        var p = oyuncuAl(c);

        if (p === null) return;

        if (!kullanabilirMi(p)) { mesaj(p, "Bu g\u00fcc\u00fc kullanma yetkin yok."); return; }

        var st = p.getStates();

        if (sarjDevam(st)) sarjDurdur(c, p, st);
        else sarjBaslat(c, p, st);
    }
    catch (err) { hataGoster(c, "sarj", err); }
}
```
