# sasara.js — analiz

[← sasara.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Saldırı olayından sonra hedefin konumu iki tick'te bir ölçülür. Üst üste birkaç ölçümde hareket etmezse durmuş sayılır ve patlama orada yapılır; süre dolarsa hareket ederken de patlar.

## Giriş noktaları
- [main()](main.md): saldırı tetikleyicisi.
- [settleCheck()](settleCheck.md): hedefin durmasını bekler.
- [restoreLayerStep()](restoreLayerStep.md): blokları katman katman geri koyar.

## Ayarlar
- `SPELL_CONFIG.DAMAGE_RADIUS` (`15.0`): Hasar alani yaricapi
- `SPELL_CONFIG.DAMAGE_AMOUNT` (`100.0`): Verilecek hasar
- `SPELL_CONFIG.DAMAGE_VICTIM` (`false`): true yaparsan savrulan kisinin kendisi de hasar alir
- `SPELL_CONFIG.SIZE_RADIUS` (`4`): 10 -> 21x21 blok alan
- `SPELL_CONFIG.MAX_DEPTH` (`4`): Maksimum derinlik
- `SPELL_CONFIG.RESTORE_START_TICK` (`80`): Patlamadan 4 saniye sonra geri doner
- `SPELL_CONFIG.SETTLE_CHECK_INTERVAL` (`2`): kac tick'te bir konum kontrol edilsin
- `SPELL_CONFIG.SETTLE_MIN_TICK` (`6`): savrulma baslasin diye en az bu kadar bekle
- `SPELL_CONFIG.SETTLE_MAX_TICK` (`120`): en gec bu kadar bekle (4 sn), durmasa da patlat
- `SPELL_CONFIG.SETTLE_STILL_COUNT` (`3`): ust uste kac kontrolde hareketsizse "durdu" say
- `SPELL_CONFIG.SETTLE_MOVE_THRESHOLD` (`0.08`): iki kontrol arasi bu mesafeden az hareket = duruyor
- `SPELL_CONFIG.GROUND_SCAN_DEPTH` (`40`): havadaysa zemini bulmak icin asagi kac blok taransin

## Dikkat
- Tetikleyicinin öznesi vurulan kişi olmalıdır.
- Savurmayı bu script yapmaz; ayrı bir vuruş gücüyle birlikte kullanılır.

## İlgili rehberler
- [Bakılan bloğu ve boş noktayı bulma](../../rehberler/hedefleme/bakilan-blok.md)
