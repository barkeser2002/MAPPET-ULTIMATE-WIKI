# Örnek: Görev pusulası

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](gorev-pusulasi-2.md)

## Nasıl çalışır, nelere dikkat

- Yön hesabında 0 derece güney, 90 batıdır; `atan2(-dx, dz)` hedefin yaw değerini verir.
- Aksiyon çubuğunu (eşya çubuğunun üstündeki yazı) saniyede dört kez yeniler. Aynı yere yazan başka bir script (sayaç, boss canı) varsa birbirlerini siler; o sırada `pusula_kapali` state'ini 1 yap.

## Geliştirme fikirleri

- En yakın hedefi seç.
- Oku ve yazıyı HUD sahnesine taşı.

## İlgili sayfalar

[tick döngüsü](../../teknikler/tick-dongusu.md) · [efekt adları](../../kopya-kagidi/efekt-adlari.md) · [IMappetQuests](../../api/IMappetQuests/index.md)
