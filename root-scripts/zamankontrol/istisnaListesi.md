# zamankontrol.js — istisnaListesi() (satır 285)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  İSTİSNA LİSTESİ (etkilenmeyecek kişiler) - sunucu state'inde
// ---------------------------------------------------------------------
function istisnaListesi(c)
{
    var st = c.getServer().getStates();

    if (!st.has("etkilenmeyenler")) return [];

    var parcalar = String(st.getString("etkilenmeyenler")).split(",");
    var sonuc = [];

    for (var i = 0; i < parcalar.length; i++)
    {
        var t = lc(String(parcalar[i]).replace(/^\s+|\s+$/g, ""));

        if (t !== "") sonuc.push(t);
    }

    return sonuc;
}
```
