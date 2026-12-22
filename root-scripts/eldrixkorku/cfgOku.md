# eldrixkorku.js — cfgOku() (satır 2838)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  TASLAK (panel durumu) ve KUYRUK
// ---------------------------------------------------
function cfgOku(p)
{
    var cfg = jsonOku(p.getStates(), K_CFG, null);

    if (cfg === null || typeof cfg !== "object") cfg = {};

    if (!cfg.hedef) cfg.hedef = "@bak";
    if (!cfg.sekme || !SPEC[cfg.sekme]) cfg.sekme = "golge";
    if (!cfg.d) cfg.d = {};

    for (var tab in SPEC)
    {
        var varsayilan = varsayilanlar(tab);
        var m = cfg.d[tab] || {};

        for (var k in varsayilan)
        {
            if (m[k] === undefined) m[k] = varsayilan[k];
        }

        cfg.d[tab] = m;
    }

    return cfg;
}
```
