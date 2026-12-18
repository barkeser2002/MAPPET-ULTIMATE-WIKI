# doom.js — tus() (satır 3019)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Elle kurulmus eski tus kayitlari (script = doom, fonksiyon = tus): hangi tusun hangi yetenek oldugu CFG.tuslar'dadir.
// Otomatik kurulumda her tus kendi tus_* fonksiyonunu cagirir (asagida). Mod kapaliyken G disindaki tuslar Minecraft'a aittir.
function tus(c)
{
    var kod = -1;

    try { kod = sayi(c.getValue("key"), -1); } catch (err) { kod = -1; }

    var fn = TUS_FN[kod];

    if (fn) tusIle(c, fn);
}
```
