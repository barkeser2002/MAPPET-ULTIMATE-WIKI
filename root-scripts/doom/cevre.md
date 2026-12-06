# doom.js — cevre() (satır 1556)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// q noktasinin "yaricap" cevresindeki vurulabilir varliklar: [{ e, u (uzaklik) }]
function cevre(p, r, w, q, yaricap)
{
    var sonuc = [];
    var L = null;

    try { L = w.getEntities(q.x, q.y, q.z, yaricap); } catch (err) { return sonuc; }

    for (var i = 0; i < L.size(); i++)
    {
        var e = L.get(i);

        if (!hedefMi(p, r, e)) continue;

        var u = mesafe(q, govde(e));

        if (u <= yaricap) sonuc.push({ e: e, u: u });
    }

    return sonuc;
}
```
