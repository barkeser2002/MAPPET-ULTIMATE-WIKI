# Örnek: Athena profil kartı

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](athena-profil-karti.md) · [sonraki](athena-profil-karti-3.md)

## Kod

```javascript
// ATHENA PROFİL KARTI - Can, tokluk ve seviye çubukları ekran kapanmadan canlı değişir.
// Gerekir: Mappet 1.3.18+ ve oyuncuda athena-ui 1.6.0+. Kurulum: main fonksiyonunu bir tuşa bağla.

var PARCA = 12;                              // bir çubuktaki kutu sayısı
var ARALIK = 10;                             // tick
var CUBUK = [
    { id: "can",    ad: "Can",    renk: "red",   oran: function (p) { return p.getHp() / p.getMaxHp(); },
      yazi: function (p) { return Math.ceil(p.getHp()) + " / " + Math.ceil(p.getMaxHp()); } },
    { id: "tok",    ad: "Tokluk", renk: "amber", oran: function (p) { return p.getHunger() / 20; },
      yazi: function (p) { return p.getHunger() + " / 20"; } },
    { id: "seviye", ad: "Seviye", renk: "green", oran: function (p) { return (p.getXpLevel() % 10) / 10; },
      yazi: function (p) { return String(p.getXpLevel()); } }
];
```
