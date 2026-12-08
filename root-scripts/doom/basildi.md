# doom.js — basildi() (satır 1134)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Tus tetikleyicisi "down" degerini yollar (1 basildi, 0 birakildi); baska tetikleyicilerde hep basildi sayilir
function basildi(c)
{
    var ham = null;

    try { ham = c.getValue("down"); } catch (err) { ham = null; }

    return (ham === null || ham === undefined) ? true : sayi(ham, 1) !== 0;
}
```
