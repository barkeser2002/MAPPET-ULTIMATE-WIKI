# Rehber: Scripti eşyaya bağlama

[← Scriptli eşyalar](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](scripti-baglama.md)

Sayılar ondalık olarak gelir (`8` yazsan da `8.0`); tam sayı gerekiyorsa `Math.floor` uygula. Yalnızca sayı ve dizgi taşınır, iç içe yapı taşınmaz. Arşivde bu alan hiç doldurulmamış; aynı scriptin `voidlarhasar.js`, `Voidlarhasar.js`, `sarphasar.js` gibi kopyaları bunun yerine çoğaltılmış.

## Komutla çağırma

Script, komut bloğundan da çalıştırılabilir:

```
/mp script exec @s ad.js
/mp script exec @s ad.js fonksiyon
```

Arşivde 230 blok böyle yazılmış; 131'inde dosya adı `.js` uzantısıyla, 99'unda uzantısız. Script bloğundan farkı: komut yeni bir olay başlatır. Subject komuttaki hedeftir, object yoktur ve tetikleyicinin değerleri (`hand`, `damage`, `x`) taşınmaz. Vuruş ya da varlığa tıklama gibi karşı tarafın önemli olduğu yerde script bloğu kullan.

230 komutun 36'sında `@s` yerine bir oyuncunun adı elle yazılmış. O eşya başka birinin elinde de adı yazılı oyuncu için çalışır; eşya el değiştirecekse `@s` kullan.

Kaynak scriptler: [`TP.js`](../../scripts/TP/index.md), [`KilikDegistirflex.js`](../../scripts/KilikDegistirflex/index.md), `voidlarhasar.js`, `voidlarbayilt.js`, `Telekinezi.js`
