# trol.js — main() (satır 246)

[← trol.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  GİRİŞ NOKTASI
// ---------------------------------------------------
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    if (!yetkiliMi(p))
    {
        p.send("§c[Trol] Bu paneli kullanma yetkin yok.");

        return;
    }

    hedefEkraniAc(c, p);
}
```
