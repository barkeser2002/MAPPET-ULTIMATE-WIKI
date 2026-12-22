# zihingucu.js — analiz

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_analiz-2.md)

## Ne yapar
Okuma yüzeyden derine ilerler: önce niyet, sonra can ve eşya, sonra odak. Kalkan engelleme, yanılsama ya da ayna modunda çalışır. İki zihin karşılaşınca güç seviyesi yüksek olan üstün gelir.

## Giriş noktaları
- [main()](main.md): paneli açar.
- [zihin_oku()](zihin_oku.md): bakılanı okumaya başlar.
- [zihin_bitir()](zihin_bitir.md): okumayı bitirir.
- [zihin_kalkan()](zihin_kalkan.md): kalkanı açar ya da kapatır.
- [zihin_dalga()](zihin_dalga.md): zihin patlaması yapar.
- [zihin_tara()](zihin_tara.md): sizi kimin okuduğunu arar.
- [zihin_kabul()](zihin_kabul.md): bağ isteğini kabul eder.
- [zihin_yanit()](zihin_yanit.md): son mesaja yanıt panelini açar.
- [restore()](restore.md): oyuncu girişi tetikleyicisi.
- [mzHandler()](mzHandler.md): paneldeki tıklamaları işler; ayrıca bağlamak gerekmez.

## Ayarlar
Dosyada açıklamalı 18 ayar var; ilk 14 tanesi:
- `POWER` (`{}`): oyuncu adi -> zihin gucu (1..5)
- `STAFF` (`[]`): girisim / okuma olaylarini bildirmek istedigin yetkili adlari
- `READ_RANGE` (`45`): okuma / radar menzili (blok) (en fazla 45)
- `READ_COST` (`15`): okuma baslatma odak maliyeti
- `READ_DRAIN` (`1.5`): okurken saniyede odak kaybi
- `AIM_RANGE` (`40`): bakisla hedef secme menzili
- `AIM_COS` (`0.97`): bakis hassasiyeti (yaklasik 14 derece)
- `STAGE2` (`80`): derin okuma icin gereken sure (tick) - zihin gucuyle azalir
- `STAGE3` (`200`): tam okuma icin gereken sure (tick)
- `FOCUS_REGEN` (`1.6`): kalkan kapaliyken saniyede odak
- `SHIELD_DRAIN` (`0.35`): kalkan acikken saniyede odak kaybi
- `SHIELD_MIN` (`15`): kalkan yukseltmek icin gereken odak
- `SHIELD_LOCK` (`200`): kirilan kalkan kac tick yeniden kurulamaz (10 sn)
- `BURST_COST` (`40`): zihin patlamasi maliyeti
