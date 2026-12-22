# HologramByPolat.js — ekrandanOku() (satır 274)

[← HologramByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Ekrandaki değerleri okur ve sınırlara göre düzeltir
function ekrandanOku(data, eski)
{
    return {
        sure: sinirla(sayiOku(data.getString("sure"), eski.sure), MIN_SURE, MAX_SURE),
        menzil: sinirla(sayiOku(data.getString("menzil"), eski.menzil), MIN_MENZIL, MAX_MENZIL),
        y: sinirla(sayiOku(data.getString("y"), eski.y), MIN_Y, MAX_Y),
        ileri: sinirla(sayiOku(data.getString("ileri"), eski.ileri), MIN_ILERI, MAX_ILERI),
        sadeceBen: data.getBoolean("sadece"),
        kendiSkin: data.getBoolean("skin"),
        kafa: data.getBoolean("kafa"),
        gm3: data.getBoolean("gm3")
    };
}
```
