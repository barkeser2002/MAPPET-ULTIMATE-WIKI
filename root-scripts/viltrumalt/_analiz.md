# viltrumalt.js — analiz

[← viltrumalt.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Merkezde kenarları pürüzlü, yayvan bir çukur oluşur; buradan dışa ve aşağıya 12 ile 30 arası rastgele sayıda dal uzar. Bloklar yaklaşık 1 saniye sonra alttan üste katman katman geri gelir.

## Giriş noktaları
- [main()](main.md): patlamayı yapar.
- [restoreLayerStep()](restoreLayerStep.md): bir katmanı geri koyar.

## Ayarlar
- `SPELL_CONFIG.DAMAGE_RADIUS` (`10`): Hasar alanı yarıçapı
- `SPELL_CONFIG.DAMAGE_AMOUNT` (`70.0`): Verilecek hasar
- `SPELL_CONFIG.CORE_RADIUS` (`8`): Merkezdeki düzensiz küre çukurun yarıçapı
- `SPELL_CONFIG.BRANCH_MIN` (`12`): Minimum dal (kök) sayısı
- `SPELL_CONFIG.BRANCH_MAX` (`30`): Maksimum dal (kök) sayısı
- `SPELL_CONFIG.BRANCH_STEPS` (`8`): Her dalın ortalama uzunluğu (adım sayısı)
- `SPELL_CONFIG.BRANCH_RADIUS` (`3`): Dalların başlangıç kalınlığı
- `SPELL_CONFIG.RESTORE_START_TICK` (`20`): Patlamadan 4 saniye sonra geri dönmeye başlar
- `SPELL_CONFIG.RESTORE_TICK_INTERVAL` (`0.1`): Katmanlar arası yenilenme hızı

## Dikkat
- Bakılan noktaya küçük çukur açan sürümü: [viltrumpat](../viltrumpat/index.md).

## İlgili rehberler
- [Kır ve onar: geçici yıkım](../../rehberler/bloklar/kir-ve-onar.md)
- [Küre, krater ve yayılan dalga](../../rehberler/bloklar/kure-ve-dalga.md)
- [Hasar verme ve iyileştirme](../../rehberler/hasar/hasar-verme.md)
