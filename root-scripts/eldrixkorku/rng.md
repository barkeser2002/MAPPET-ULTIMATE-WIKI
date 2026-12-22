# eldrixkorku.js — rng() (satır 1848)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  EKRAN SAHNELERİ (hedefin ekranında açılan sahte arayüzler)
//  Her sahne, kare kare yeniden açılan bir UI olarak çizilir.
//  KAÇIŞ KİLİDİ açıkken UI "kapatılamaz" olarak açılır: ESC ve düğmeler
//  işe yaramaz, sahne tam olarak belirlenen süre sonunda kendiliğinden kapanır.
// ---------------------------------------------------
function rng(tohum)
{
    var s = Math.floor(tohum) % 2147483647;

    if (s <= 0) s += 2147483646;

    return function ()
    {
        s = (s * 16807) % 2147483647;

        return (s - 1) / 2147483646;
    };
}
```
