# itaatamasyali.js — analiz

[← itaatamasyali.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_analiz-2.md)

## Ne yapar
Bütün eğik oyuncular tek bir döngüyle yürütülür ve sunucu state'inde kayıtlıdır. Panelde kimin kaç saniyedir eğik olduğu görülür, tek tek ya da toplu kaldırılabilir; derinlik ve hız ayarlanır.

## Giriş noktaları
- [main()](main.md): bakılan oyuncuyu eğer ya da kaldırır; SHIFT ile paneli açar.
- [panel()](panel.md): paneli açar.
- [itaatGiris()](itaatGiris.md): oyuncu girişi tetikleyicisi; eğikken çıkmış olan oyuncuyu serbest bırakır ve eski morph'unu geri verir.
- [itaatAcil()](itaatAcil.md): herkesi hemen kaldırır.
- [handler()](handler.md): paneldeki tıklamaları işler; ayrıca bağlamak gerekmez.

## Ayarlar
Dosyada açıklamalı 28 ayar var; ilk 14 tanesi:
- `YETKILILER` (`["oyuncuadi"]`): Scripti kullanabilen isimler (kucuk harf). Bos = herkes. SADECE SAHIBI
- `MENZIL` (`30`): Bakarak secebilecegin en uzak mesafe (blok)
- `EGIK_PITCH` (`80`): Kafa ne kadar egilsin (0 = duz, 90 = tam yere bakar)
- `EGILME_TICK` (`14`): Kafanin asagi inme suresi (tick, 20 tick = 1 sn)
- `KALKMA_TICK` (`16`): Kafanin geri kalkma suresi (tick)
- `TUTMA_ARALIK` (`2`): Egik beklerken kac tickte bir yeniden sabitlensin
- `BEKLEME_MS` (`1000`): Art arda basmayi engelleyen bekleme (ms)
- `HATA_AYIKLA` (`false`): true: hangi yontemin calistigini sana yazar
- `GOVDE_EGIL` (`true`): true: kafayla birlikte govde de egilsin
- `POZ_ADI` (`"sneaking"`): Blockbuster modelindeki pose adi (panelden de secilebilir)
- `YEDEK_MORPH_KULLAN` (`true`): Hedefin morph'u yoksa yedek morph ile poz verilsin mi?
- `YEDEK_MORPH` (`"{Name:\"blockbuster.alex\"}"`): Morph'u olmayan oyuncular icin yedek model
- `POZ_KONTROL_TICK` (`40`): Egik beklerken pozun bozulup bozulmadigi kac tickte bir kontrol edilsin
