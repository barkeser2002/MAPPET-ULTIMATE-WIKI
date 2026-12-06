# doom.js — botSupur() (satır 2568)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Mod acilirken: listedeki ve (sunucu yeniden baslamissa) sahipsiz kalmis botlari temizler
function botSupur(p, r)
{
    var w = null;

    try { w = p.getWorld(); } catch (err) { return; }

    for (var i = 0; i < r.botlar.length; i++) botSil(w, r.botlar[i], false);

    r.botlar = [];

    try
    {
        var q = konum(p);
        var L = w.getEntities(q.x, q.y, q.z, 48);

        for (var j = 0; j < L.size(); j++)
        {
            var e = L.get(j);

            if (!e.isNpc()) continue;

            var s = e.getStates();

            if (s && s.has("doom_sahip") && String(s.getString("doom_sahip")) === r.id) e.remove();
        }
    }
    catch (e2) {}
}
```
