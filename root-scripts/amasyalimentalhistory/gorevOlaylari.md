# amasyalimentalhistory.js — gorevOlaylari() (satır 624)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
function gorevOlaylari(p)
{
    var l = [];

    try
    {
        var ids = Java.from(p.getQuests().getIds());

        for (var i = 0; i < ids.length; i++)
        {
            var id = String(ids[i]);

            l.push({ id: id, bitti: p.getQuests().isComplete(id) });
        }
    }
    catch (err) {}

    return l;
}
```
