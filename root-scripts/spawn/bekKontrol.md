# spawn.js — bekKontrol() (satır 346)

[← spawn.js](index.md) · [← Master](../../wiki.md)

```javascript
function bekKontrol(p, st, ad)
{
    var bek = num(st, "hs_cd_" + ad, 0) - simdi();

    if (bek > 0) { mesaj(p, "\u015earj oluyor: " + Math.ceil(bek / 1000) + " sn"); return false; }

    return true;
}
```
