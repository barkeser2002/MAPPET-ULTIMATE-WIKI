# Örnek: Üniformayla sızma

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](uniforma-ile-sizma-3.md)

## Ayarlar

- `FRAKSIYON`, `SUBAY`, `SUBAY_UZAKLIK`.
- `ORTULU_PUAN`: gizliyken geçici puan; varsayılan eşiklerde 150 pasif demektir.
- `PARCALAR`: dört parçanın görünen adı.
- `IFSA_DK`: yakalandıktan sonraki süre.

## Nasıl çalışır, nelere dikkat

- Gerçek puan `sizma.gercek` state'inde saklanır, üniforma çıkınca geri yazılır. Gizliyken başka bir scriptin verdiği puan bu yüzden kaybolur.
- Puanı hiç yazılmamış oyuncuda state silinir, fraksiyonun varsayılan tutumuna dönülür.

## Geliştirme fikirleri

- Reisin arkasından geçene izin ver: `getLook()` ile bakış yönünü denetle.
- Eksik parça varsa şüphe çubuğu doldur.

## İlgili sayfalar

[tick döngüsü](../../teknikler/tick-dongusu.md) · [eşya oluşturma](../../rehberler/envanter/esya-olusturma.md) · [state temelleri](../../rehberler/veri-saklama/state-temelleri.md)
