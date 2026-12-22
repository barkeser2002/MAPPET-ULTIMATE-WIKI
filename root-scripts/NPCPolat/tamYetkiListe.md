# NPCPolat.js — tamYetkiListe() (satır 95)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---- TAM YETKİ (v18): sahip tarafından verilir ----
function tamYetkiListe(c)
{
    var raw = String(c.getServer().getStates().getString(KEY_TAMYETKI));
    var out = [];

    if (raw.length > 0 && raw !== "null" && raw !== "undefined")
    {
        var p = raw.split(";");

        for (var i = 0; i < p.length; i++)
        {
            if (p[i].length > 0) out.push(p[i]);
        }
    }

    return out;
}
```
