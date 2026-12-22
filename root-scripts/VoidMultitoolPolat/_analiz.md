# VoidMultitoolPolat.js — analiz

[← VoidMultitoolPolat.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Oyuncunun olduğu yere `blockbuster:model` bloğu konur ve oyuncu özel bir morph'a geçer. Blok kırılırsa script sessizce bekler. Aynı ya da başka bir yere yeniden konduğunda oyuncu oraya ışınlanır, blok silinir ve oyuncu hayatta kalma moduna geçer. Morph kalır; oyuncu yanarsa eski morph'una döner.

## Giriş noktaları
- [main()](main.md): takibi başlatır.
- [kumKonuldu()](kumKonuldu.md): blok koyma tetikleyicisi.

## Ayarlar
Dosyada açıklamalı 17 ayar var; ilk 14 tanesi:
- `BLOK_ID` (`"blockbuster:model"`): Takip edilecek blok (artik kum degil, Blockbuster model blogu)
- `BLOK_META` (`-1`): 1 = meta fark etmez
- `TICK_ARALIK` (`2`): Kontrol hızı (tick). 20 tick = 1 sn
- `DEBUG` (`false`): true yaparsan neyin algılandığını sana yazar (sorun giderme için)
- `TARAMA_MENZIL` (`8`): Diğer oyuncuların baktığı yer en fazla kaç blok uzakta taransın
- `K_AKTIF` (`"kum_aktif"`): takip açık mı (1/0)
- `K_LOOP` (`"kum_loop"`): döngü kimliği
- `K_KIRIK` (`"kum_kirik"`): takip edilen kum kırıldı mı (1/0)
- `K_X` (`"kum_x"`): takip edilen kumun koordinatları
- `K_PITCH` (`"kum_pitch"`): script başındaki bakış yönü
- `K_ESKI_GM` (`"kum_eski_gm"`): scripti acmadan onceki oyun modu
- `K_YANMA` (`"kum_yanma"`): yanma beklemesi aktif mi (1/0)
- `K_YLOOP` (`"kum_yloop"`): yanma dongusu kimligi
- `BASLANGIC_BLOK` (`true`): true: script blok koyar, sen kirip tekrar koyunca (ILK koyusunda) gm0 + tp. false: script blok koymaz, ilk konulan ...

## Dikkat
- Morph ve felç etkisi başka modların kimliklerini kullanır (`pearlstudios:fallen`, `ebwizardry:paralysis`).

## İlgili rehberler
- [Hız, uçuş ve oyun modu](../../rehberler/hareket/hiz-ve-ucus.md)
