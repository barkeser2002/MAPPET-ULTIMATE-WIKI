# spatial_interference.js — topla() (satır 1372)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
// Arayüzdeki tüm giriş değerlerini nav.v içine alır (i_ metin, t_ sayı, g_ anahtar)
function topla(nav, data)
{
    var it = data.keys().iterator();

    while (it.hasNext())
    {
        var k = String(it.next());
        var on = k.substring(0, 2);

        if (on === "i_") nav.v[k] = String(data.getString(k));
        else if (on === "t_") nav.v[k] = Number(data.getDouble(k));
        else if (on === "g_") nav.v[k] = (data.getBoolean(k) === true);
    }
}
```
