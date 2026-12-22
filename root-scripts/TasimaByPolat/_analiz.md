# TasimaByPolat.js — analiz

[← TasimaByPolat.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Hedefin morph'u, kullananın morph'undaki "anchor" uzvuna yeni bir parça olarak eklenir. Hedef izleyici moduna alınır ve 5 tick'te bir kullananın yanına ışınlanır. İkinci çalıştırma parçayı kaldırır ve hedefi hayatta kalma moduna döndürür.

## Giriş noktaları
- [main()](main.md): taşımayı başlatır ya da bitirir.

## Ayarlar
- `MENZIL` (`3`): (bakilanVarlik yardımcısı için) bakma menzili
- `MAKS_MESAFE` (`3`): en yakın oyuncu en fazla kaç blok uzakta aranır (0 = sınırsız)
- `TP_ARALIK` (`5`): kaç tickte bir teleport
- `BASLAT_GM` (`3`): başlatınca hedefin gamemode'u (3 = spectator)
- `DURDUR_GM` (`0`): durdurunca hedefin gamemode'u (0 = survival)
- `STATE_DONGU` (`"ma_dongu"`): teleport döngüsünün kimliği (eski döngüleri durdurmak için)
- `ANCHOR_LIMB` (`"anchor"`): hedef morphun takılacağı limb

## Dikkat
- Kullananın morph'unda "anchor" adlı bir uzuv olmalıdır.
- Bitince hedefi eski moduna değil, sabit olarak `gamemode 0` moduna alır.

## İlgili rehberler
- [Morph oluşturma ve uygulama](../../rehberler/morph/morph-olusturma.md)
- [NBT okuma ve yazma](../../rehberler/java/nbt-okuma-yazma.md)
- [Işınlanma](../../rehberler/hareket/isinlanma.md)
