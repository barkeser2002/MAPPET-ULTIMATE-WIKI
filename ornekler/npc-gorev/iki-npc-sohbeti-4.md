# Örnek: Kendi aralarında konuşan NPC'ler

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](iki-npc-sohbeti-3.md)

## Nasıl çalışır, nelere dikkat

- Hangi satırda olunduğu bellektedir; `satir` fonksiyonu her satırdan sonra kendini `scheduleScript` ile yeniden çağırır.

## Geliştirme fikirleri

- Bir satıra `state` alanı ekle: duyan oyuncuda ipucu state'i yazılsın.
- Oyuncu eğiliyorsa duyma uzaklığını ikiye katla.

## İlgili sayfalar

[gecikmeli çalıştırma](../../rehberler/zamanlama/gecikmeli-calistirma.md) · [döngü kurma](../../rehberler/zamanlama/dongu-kurma.md) · [geçici bellek](../../rehberler/veri-saklama/gecici-bellek.md)
