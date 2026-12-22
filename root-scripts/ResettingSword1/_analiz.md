# ResettingSword1.js — analiz

[← ResettingSword1.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Yalnızca scripti çalıştıran oyuncuyu etkiler. Geçmiş `[1, 2, 3, 4]` ise 4 şu anki morph'tur; oyuncu sırayla 3, 2 ve 1. morph'una döner ve kullanılan kayıtlar silinir. `GERI_MODU` "tek" ise (dosyadaki değer) her kullanımda bir adım gider, "otomatik" ise tek kullanımda yarım saniye arayla başa kadar sarar.

## Giriş noktaları
- [main()](main.md): geri sarmayı başlatır.

## Ayarlar
- `YETKILILER` (`[]`): Boş = HERKES kullanabilir. Kısıtlamak için isim ekle: ["oyuncuadi"] (küçük harf)
- `GERI_MODU` (`"tek"`): "tek" = her çalıştırışta SADECE 1 morph geri (varsayılan) | "otomatik" = en başa kadar adım adım
- `ADIM_TICK` (`10`): Otomatik modda iki adım arası bekleme (tick). 10 = 0.5 sn, 20 = 1 sn
- `BILDIR` (`false`): (kullanilmiyor) hicbir yazi gonderilmez
- `OYUNCUYA_BILDIR` (`false`): (kullanilmiyor) hicbir yazi gonderilmez
- `MORPH_YOK` (`"__yok__"`): Script 1 ile AYNI olmalı

## Dikkat
- Geçmişi [ResettingEllemeyinBozulur](../ResettingEllemeyinBozulur/index.md) kaydeder; o script çalışmıyorsa sarılacak bir şey yoktur.

## İlgili rehberler
- [Liste ve geçmiş tutma](../../rehberler/veri-saklama/liste-ve-gecmis.md)
- [Morph geçmişi ve geri alma](../../rehberler/morph/morph-gecmisi.md)
