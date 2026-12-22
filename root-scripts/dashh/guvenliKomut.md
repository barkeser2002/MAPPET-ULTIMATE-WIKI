# dashh.js — guvenliKomut() (satır 198)

[← dashh.js](index.md) · [← Master](../../wiki.md)

```javascript
// Komut calistirirken hata patlarsa script'in tamamen durmamasi icin sarmalayici.
function guvenliKomut(oyuncu, komut) {
    try { oyuncu.executeCommand(komut); } catch (e) {}
}
```
