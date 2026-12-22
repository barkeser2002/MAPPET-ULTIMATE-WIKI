# viltrumpat.js — analiz

[← viltrumpat.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Bakış yönü 60 bloğa kadar taranır. Patlama sesi yaklaşık 29 blok uzaktan duyulur; bloklar katman katman geri konur.

## Giriş noktaları
- [main()](main.md): patlamayı yapar.
- [restoreLayerStep()](restoreLayerStep.md): bir katmanı geri koyar.

## Ayarlar
- `SPELL_CONFIG.MAX_RANGE` (`60.0`): Işın tarama mesafesi
- `SPELL_CONFIG.DAMAGE_RADIUS` (`8`): Hasar alanı yarıçapı
- `SPELL_CONFIG.DAMAGE_AMOUNT` (`20.0`): Verilecek hasar
- `SPELL_CONFIG.SIZE_RADIUS` (`4`): 2 sağ, 2 sol + 1 orta = 5x5 BLOK ALAN
- `SPELL_CONFIG.MAX_DEPTH` (`2`): Maksimum Derinlik (Rastgele 2-4 blok arası çöker)
- `SPELL_CONFIG.RESTORE_START_TICK` (`80`): PATLAMADAN TAM 4 SANİYE (80 TICK) SONRA GERİ DÖNER
- `SPELL_CONFIG.RESTORE_TICK_INTERVAL` (`1`): Hızlı yenilenme adımı

## Dikkat
- Çukur boyutu, hasar ve onarım süresi yalnızca `SPELL_CONFIG` değiştirilerek ayarlanır.

## İlgili rehberler
- [Kır ve onar: geçici yıkım](../../rehberler/bloklar/kir-ve-onar.md)
