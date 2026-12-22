# ResettingSword1.js — analiz

[← ResettingSword1.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Geçmiş `[1, 2, 3, 4]` ise oyuncu sırayla 4, 3, 2 ve 1. morph'una döner ve kullanılan kayıtlar silinir. `GERI_MODU` "otomatik" ise tek kullanımda başa kadar sarar, "tek" ise her kullanımda bir adım gider.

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
