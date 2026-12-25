# Rehber: Scriptin sürüm geçmişi

[← Temeller](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](surum-gecmisi-2.md)

Mappet her kayıtta scriptin kodunu ayrı bir sürüm olarak saklar. Bozduğun kodu geri alabilir, kimin hangi satırı yazdığını görebilirsin.

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde yoktur.

## Bozulan scripti geri al

1. **Scriptler** panelinde scripti aç ve **Sürüm geçmişi...** simgesine bas. Editördeki kodun önce kaydedilir.
2. Soldaki listeden çalıştığını bildiğin sürümü seç.
3. **Bu sürüme dön** düğmesine bas ve onayla.

Seçtiğin kod hemen kaydedilir ve yeni bir sürüm olur. Dönmeden önceki kod da geçmişte kalır, istersen ona da dönersin.

Scripti düzenleme izni olan herkes geçmişini görebilir.

## Listede ne yazar

Her satırda sürüm numarası, kaydeden kişi, zaman, eklenen ve silinen satır sayısı (`+12 -3` gibi) vardır. Bazı satırlarda not da olur:

| Yazı | Anlamı |
| --- | --- |
| **bilinen ilk sürüm** | Geçmiş tutulmaya başladığında var olan kod. Yazanı "bilinmiyor" görünür. |
| **#7 sürümüne dönüş** | Birisi 7 numaralı sürüme döndü. |
| **silindi** | Script o anda silindi. |
| **oyun dışından değişti** | Dosya panel yerine sunucu klasöründe değişti. |

## Üç görünüm

| Sekme | Ne gösterir |
| --- | --- |
| **Ne değişti** | Seçtiğin sürümün bir öncekine göre farkı. Eklenen satır yeşil, silinen kırmızıdır. Değişmeyen yerler "40 satır aynı" diye katlanır. |
| **Şimdiyle fark** | Seçtiğin sürümden bugünkü koda kadar değişenler. Geri dönmeden önce buna bak: dönersen bu değişiklikler gider. |
| **Satır sahipleri** | Her satırın yanında onu yazan kişi ve sürüm numarası. Fareyi üstünde tutunca tarih çıkar. |
