# amasyalimentalhistory.js — denetimEkle() (satır 785)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  BAĞLANTI (makine <-> denek)
// ---------------------------------------------------------------------
function denetimEkle(c, op, hedef, olay)
{
    try
    {
        var l = jparse(SS(c).getString("mh_denetim"), []);

        l.push({ t: simdi(), op: String(op), h: String(hedef), o: temiz(olay, 60) });

        while (l.length > 40) l.shift();

        SS(c).setString("mh_denetim", JSON.stringify(l));
    }
    catch (err) {}
}
```
