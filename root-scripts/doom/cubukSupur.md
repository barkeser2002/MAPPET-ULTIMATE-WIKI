# doom.js — cubukSupur() (satır 2376)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Yere dusmus yetenek esyalarini siler (olum, Q)
function cubukSupur(w, q, yaricap)
{
    var L = null;

    try { L = w.getEntities(q.x - yaricap, q.y - yaricap, q.z - yaricap, q.x + yaricap, q.y + yaricap, q.z + yaricap); }
    catch (err) { return; }

    for (var i = 0; i < L.size(); i++)
    {
        var e = L.get(i);

        try
        {
            if (!e.isItem()) continue;

            var id = esyaYet(e.getItem());

            if (id && id !== "#cekirdek") e.remove();
        }
        catch (e2) {}
    }
}
```
