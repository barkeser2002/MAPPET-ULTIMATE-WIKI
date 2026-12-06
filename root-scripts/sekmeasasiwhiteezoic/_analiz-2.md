# sekmeasasiwhiteezoic.js — analiz

[← sekmeasasiwhiteezoic.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](_analiz.md)

## Dikkat
- Bekleme state'e değil belleğe yazılır; sunucu yeniden başlayınca sıfırlanır.
- `.active` anahtarındaki jeton döngünün sahibidir: oyuncu ölür, boyut değiştirir ya da bineğe binerse jeton silinir ve döngü durur.
- Oyuncu 10 tick içinde havalanamadıysa (tavan, dar yer) döngü kendini bitirir.
- `field_70133_I` karışık (SRG) addır; yalnızca 1.12.2'de geçerlidir.

## İlgili rehberler
- [Bekleme süresi (cooldown)](../../rehberler/zamanlama/bekleme-suresi.md)
- [Atılma ve fırlatma](../../rehberler/hareket/atilma-ve-firlatma.md)
