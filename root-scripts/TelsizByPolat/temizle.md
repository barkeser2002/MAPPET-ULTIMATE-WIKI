# TelsizByPolat.js — temizle() (satır 96)

[← TelsizByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function temizle(metin)
{
    return String(metin)
        .replace(/[\r\n]+/g, " ")
        .replace(/\u00a7/g, "")   // § karakteri
        .replace(/\[/g, "(")      // Mappet biçim kodu başlatıcısı
        .trim()
        .substring(0, MAKS_MESAJ_UZUNLUK);
}
```
