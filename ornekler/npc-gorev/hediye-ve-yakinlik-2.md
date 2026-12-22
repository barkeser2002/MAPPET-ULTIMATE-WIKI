# Örnek: Hediye ve yakınlık

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](hediye-ve-yakinlik.md) · [sonraki](hediye-ve-yakinlik-3.md)

## Kod (devamı)

```javascript
// Kalp sayısına göre boş elle konuşunca söylenen söz
var SOZLER = [
    "Buyurun, bir şey mi bakmıştınız?",
    "Yine geldin demek. İyi ettin.",
    "Bugün dükkân çok sıkıcıydı, iyi ki uğradın.",
    "Biliyor musun, bu dükkân eskiden annemindi.",
    "Sana güveniyorum. Akşam dereye inecek misin?",
    "Sen benim en yakın dostumsun."
];

// Kalp sayısı -> o seviyeye ilk ulaşınca verilen ödül
var ODULLER = {
    2: { esya: "minecraft:golden_apple", adet: 1, not: "Bunu sana ayırmıştım." },
    5: { esya: "minecraft:diamond", adet: 3, not: "Annemden kalmıştı. Artık senin." }
};
```
