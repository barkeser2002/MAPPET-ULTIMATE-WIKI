# Sürüm notları: 1.3.41

[← Yeni sürüm başvurusu](index.md) · [← Master](../wiki.md)

Parça 2/2 · [önceki](surum-notlari.md)

## Düzeltilen

Kişisel scriptlerin 8 olayda çalışmaması düzeltildi. Olayın sunucu ayarlarında adımı olmasa da script artık başlar. Bütün olaylar: [olaylar, tuşlar ve zamanlayıcı](../ozel-alan/olaylar-ve-tuslar-2.md).

| Olay | Ne zaman |
| --- | --- |
| `player_death` | Sen ölünce |
| `entity_death` | Öldürdüğün varlık ölünce |
| `player_open_container`, `player_close_container` | Sandık ya da menü açınca, kapatınca |
| `living_equipment_change` | Ekipmanın değişince |
| `projectile_impact` | Mermi sana isabet edince |
| `state_changed` | Kendi state'in değişince |
| `player_journal` | Günlük tuşuna basınca |

Video ekranı: oyuncu uzaklaşınca ekran eski filmini oynatmayı sürdürüyordu, bu da düzeltildi.

## Scriptler için

Script API'si aynı kaldı: yeni metot eklenmedi, adı ya da değerleri değişen metot yok.

## Deneme durumu

Sinema odaları iki oyuncuyla test ortamında denendi. Canlı sunucuda oyuncularla henüz denenmedi. Kişisel olaylar, script kilidi ve lisans değişikliği otomatik testlerden geçti, oyunda denenmedi.
