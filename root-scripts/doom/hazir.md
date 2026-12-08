# doom.js — hazir() (satır 1448)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Bekleme suresi ve enerji denetimi; olmazsa oyuncuya soyler
function hazir(p, r, y, bedel)
{
    var k = kalanBekleme(r, y);

    if (k > 0)
    {
        bildir(p, "\u00a77" + y.ad + ": \u00a7f" + sureYaz(k));

        return false;
    }

    if (!yeter(r, y.tur, bedel === undefined ? y.bedel : bedel))
    {
        bildir(p, "\u00a7c" + turAdi(y.tur) + " yetersiz \u00a77(" + y.ad + ")");

        try { p.playStaticSound("block.note.bass", 0.6, 0.6); } catch (err) {}

        return false;
    }

    return true;
}
```
