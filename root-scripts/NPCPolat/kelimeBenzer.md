# NPCPolat.js — kelimeBenzer() (satır 1268)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Mesajdaki kelime, kalıptaki kelimeye benziyor mu? (kısa kelimeler tam eşleşmeli)
function kelimeBenzer(mesajKelime, kalipKelime)
{
    if (mesajKelime === kalipKelime) return true;

    var l = kalipKelime.length;
    var izin = l <= 2 ? 0 : (l <= 5 ? 1 : 2);

    if (izin === 0) return false;
    if (mesajKelime.charAt(0) !== kalipKelime.charAt(0)) return false;

    return kelimeMesafe(mesajKelime, kalipKelime) <= izin;
}
```
