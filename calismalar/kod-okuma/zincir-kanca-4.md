# Kod okuma K4: Zincir kanca (zincirkanca.js)

[← Kod okuma](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](zincir-kanca-3.md)

## Bu scriptten alınacaklar

- Geri alınamayan şeyler (bekleme süresi, kilit) bütün denetimlerden sonra yazılır.
- Kilit hem zaman aşımı hem sahip taşır; hiçbir çıkış yolu unutulsa bile sistem kendini toparlar.
- Uzun süren her döngü, her turda dünyayı yeniden doğrular: oyuncular hâlâ orada mı, hâlâ aynı boyutta mı, yol hâlâ açık mı.
- Döngünün gövdesi `try` içindedir ve `catch` kilidi bırakır; hata hedefi kilitli bırakamaz.

## Değiştir

1. Hedefi çekmek yerine atanı hedefe çek. Hangi iki değişkenin rolü değişir, hangi denetimler tersine döner?
2. Kancayı NPC'lerde de çalıştır. `getPlayer(ad)` ile yeniden bulma NPC için ne olmalı?
3. Kilidin 6 saniyelik ömrü ile 40 tick'lik çekme süresi arasındaki ilişkiyi açıkla. `PULL_TICKS` 200 yapılırsa ne bozulur?

Kaynak scriptler: [`zincirkanca.js`](../../root-scripts/zincirkanca/index.md)
