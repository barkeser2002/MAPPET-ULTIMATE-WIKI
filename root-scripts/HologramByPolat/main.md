# HologramByPolat.js — main() (satır 95)

[← HologramByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  GİRİŞ: Shift basılıysa ayar ekranı, değilse hologram
// ---------------------------------------------------
function main(c)
{
    var oyuncu = c.getSubject();

    if (!oyuncu || !oyuncu.isPlayer())
    {
        return;
    }

    if (oyuncu.isSneaking())
    {
        ayarEkraniAc(c, oyuncu);

        return;
    }

    hologramOlustur(c, oyuncu, ayarOku(oyuncu));
}
```
