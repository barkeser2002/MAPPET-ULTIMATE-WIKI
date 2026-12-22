# NPCPolat.js — askerYoklama() (satır 1068)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// ASKER! komutu: her bot sırayla <BotV1>, <BotV2> ... diye komutana cevap verir
// Cevaplar 5 tick (0.25 sn) gecikmeyle gelir; böylece senin yazdığın mesaj önce sohbette görünür.
function askerYoklama(c, bots)
{
    c.scheduleScript("askerGonder", 5);
}
```
