# knullarmy.js — analiz

[← knullarmy.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Yerde rün çemberi ve kızıl sütun oluşur, askerler teker teker yükselir. Asker, Avcı (hızlı) ve Muhafız (ağır) tipleri vardır. Panelden formasyonla takip, bekleme, saldırı ve hedef kilitleme emri verilir.

## Giriş noktaları
- [main()](main.md): komuta panelini açar.
- [panel()](panel.md): paneldeki tıklamaları işler; ayrıca bağlamak gerekmez.
- [tick()](tick.md): ritüel, ordu ve ejderha döngüsü.

## Ayarlar
Dosyada açıklamalı 15 ayar var; ilk 14 tanesi:
- `QUALITY` (`2`): 1 = hafif, 2 = normal, 3 = ağır görsel
- `RANGE` (`8`): panelde müttefik seçme menzili
- `TICK` (`2`): döngü aralığı (tick)
- `MAX_ARMY` (`40`): kişi başı en fazla asker
- `LIFETIME` (`12000`): askerin ömrü (tick, 12000 = 10 dk)
- `AGGRO_FOLLOW` (`16`): takip modunda saldırı menzili
- `AGGRO_HOLD` (`8`): bekle modunda saldırı menzili
- `AGGRO_CHARGE` (`60`): saldırı modunda arama menzili
- `RITUAL_STEPS` (`50`): ritüel süresi (adım; 50 adım = 100 tick = 5 sn)
- `SPAWN_START` (`22`): askerler bu adımdan itibaren yükselir
- `DRAGON_STEPS` (`70`): ejderha uçuş süresi (adım)
- `DARK_CD` (`1200`): Karanlık Çökmesi bekleme (tick, 1200 = 60 sn)
- `DARK_RANGE` (`30`): Karanlık Çökmesi menzili
- `armies` (`{}`): komutanAdı -> ordu kaydı

## Dikkat
- Panelde `knull_army` adıyla kayıtlı olmalıdır.
- Acil temizlik: `/kill @e[tag=knull_army]`.

## İlgili rehberler
- [Döngü kurma: kendini yeniden zamanlama](../../rehberler/zamanlama/dongu-kurma.md)
- [NPC çağırma ve kaldırma](../../rehberler/npc/npc-cagirma.md)
- [NPC davranışını ayarlama](../../rehberler/npc/npc-davranis.md)
- [Ordu yönetimi: birliği kaydetme ve emir verme](../../rehberler/npc/ordu-yonetimi.md)
