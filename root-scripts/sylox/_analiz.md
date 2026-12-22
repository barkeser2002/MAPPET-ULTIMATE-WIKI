# sylox.js — analiz

[← sylox.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
`lockPosition` ve `lockRotation` ile oyuncular kilitlenir, süre sonunda `unfreeze` kilitleri kaldırır.

## Giriş noktaları
- [main()](main.md): alanı dondurur.
- [unfreeze()](unfreeze.md): süre dolunca kilitleri kaldırır.

## Ayarlar
- `DURATION` (`10`): saniye

## Dikkat
- `IMMUNE` listesindekiler donmaz; isimleri küçük harfle yazın, büyük harf içeren isim eşleşmez. Kullananın da donması için `AFFECT_CASTER = true` yapın.
- Alan dondurmanın en kısa ve temiz örneklerinden biridir.
- Yayınlanan kopyada gerçek oyuncu adları `OyuncuAdi` yer tutucusuyla değiştirildi; kendi adınızı yazın.

## İlgili rehberler
- [Script iskeleti: main(c) ve olay nesnesi](../../rehberler/temeller/script-iskeleti.md)
- [Yetki kontrolü: scripti kim kullanabilir](../../rehberler/temeller/yetki-kontrolu.md)
- [Gecikmeli çalıştırma: scheduleScript](../../rehberler/zamanlama/gecikmeli-calistirma.md)
- [Süreli etki ve geri alma](../../rehberler/zamanlama/sureli-etki.md)
- [Yarıçap taraması: çevredeki varlıklar](../../rehberler/hedefleme/yaricap-taramasi.md)
- [Dondurma: konum ve bakış kilidi](../../rehberler/hareket/dondurma.md)
