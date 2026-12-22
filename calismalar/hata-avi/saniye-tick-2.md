# Hata avı H25: Yarım saniyede biten iksir

[← Hata avı](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](saniye-tick.md)

## Ders

- Süreyi çıplak sayı olarak yazma. `10 * SANIYE` hem doğrudur hem okunur; `200` yazınca bir ay sonra sen de hesaplarsın.
- Tick isteyenler: `scheduleScript`, `applyPotion`, `setCooldown`, `sendTitleDurations`, `displayMorph`, `moveTo`. Saniye isteyen: `setBurning`. Milisaniye: `Date.now()`.
- Belirtiden birim bulunur: 20 kat kısa sürüyorsa saniye yerine tick beklenmiştir, 20 kat uzunsa tersi.
- Tam tablo: [zamanlama kopya kâğıdı](../../kopya-kagidi/zamanlama.md).
