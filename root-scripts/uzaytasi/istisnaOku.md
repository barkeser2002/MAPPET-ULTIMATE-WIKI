# uzaytasi.js — istisnaOku() (satır 399)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  İSTİSNA LİSTESİ (kuyu / kafes / çek / yer değiştirmeden etkilenmeyenler)
// ---------------------------------------------------------------------
function istisnaOku(c)
{
    var st = c.getServer().getStates();

    if (!st.has("uz_istisna")) return [];

    var p = String(st.getString("uz_istisna")).split(",");
    var s = [];

    for (var i = 0; i < p.length; i++)
    {
        var t = String(p[i]).replace(/^\s+|\s+$/g, "");

        if (t !== "") s.push(t);
    }

    return s;
}
```
