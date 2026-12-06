# CustomPose ile canlı poz animasyonu

[← Teknikler](index.md) · [← Master](../wiki.md)

Oyuncunun Blockbuster model morph'una script içinden her tick yeni poz vermek için. Fikir: morph'un SNBT metnindeki `CustomPose` bloğunu yeniden yazıp `setMorph` ile geri uygulamak.

## Adımlar
1. Morph'u metne çevir: [morph yedekleme](morph-yedekle.md).
2. Metni ayrıştır: `CustomPose:{Size:[..],Poses:{uzuv:{P:[..],R:[..],S:[..]}}}` → uzuv listesi ve bloğun öncesi / sonrası ([SNBT ayrıştırma](snbt-ayristirma.md)).
3. `CustomPose` yoksa varsayılan uzuv listesi kur.
4. Her tick: [poz parametrelerinden](poz-kutuphanesi.md) uzuv dönüşlerini hesapla, `R` değerlerini yeniden yaz, metni birleştir, `mappet.createMorph(snbt)` ve `setMorph`.

## Uzuv adları
`anchor`, `body`, `head`, `left_arm`, `right_arm`, `left_leg`, `right_leg`, `bodywear`, `left_armwear`, `right_armwear`, `left_legwear`, `right_legwear`, `outer`

## Alanlar
- `P` konum, `R` dönüş (derece), `S` ölçek; sayılar `1.50f` biçiminde yazılır.
- `anchor` tüm gövdeyi taşır: `R` X değeri -90 civarında sırtüstü yatırır, `P` Y değeri gövdeyi alçaltır.
- dovus.js kendi döndürdüğü kol ve bacaklara `F:1b` ekler (kodda `sabit`). Amaç büyük olasılıkla yürüme ve kol sallama animasyonunun poza karışmaması; Blockbuster kaynağından doğrulanmadı.

Örnek: dovus.js [tabanHazirla()](../root-scripts/dovus/tabanHazirla.md), [uzuvDonusum()](../root-scripts/dovus/uzuvDonusum.md), [nbtUret()](../root-scripts/dovus/nbtUret.md), [morphUygula()](../root-scripts/dovus/morphUygula.md).
