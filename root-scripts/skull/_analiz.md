# skull.js — analiz

[← skull.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Işınlar yolu üzerindeki ve bakılan noktadaki canlılara yarım saniyede bir hasar verir; oyunculara hasar varsayılan olarak kapalıdır. "Salvo" kısa süreli, iki kat hasarlı bir atıştır. Hasar, menzil, boyut ve efekt ayarları panelden değiştirilir ve oyuncuya özel saklanır.

## Giriş noktaları
- [main()](main.md): paneli açar.
- [power_on()](power_on.md): gücü açar.
- [power_off()](power_off.md): gücü kapatır.
- [power_toggle()](power_toggle.md): açar ya da kapatır.
- [salvo()](salvo.md): güçlü atış yapar; güç açık olmalıdır.
- [restore()](restore.md): oyuncu girişi tetikleyicisi; açık kalan gücü yeniden başlatır.
- [skHandler()](skHandler.md): paneldeki tıklamaları işler; ayrıca bağlamak gerekmez.

## Ayarlar
- `HIT_NPCS` (`false`): Mappet NPC'lerine de hasar verilsin mi
- `SALVO_COOLDOWN` (`200`): buyuk salvo bekleme suresi (tick)
- `SALVO_TICKS` (`28`): buyuk salvo suresi (tick)
- `SKULL_STEP` (`0.16`): kafatasi piksel araligi (blok)
- `SK_EVERY` (`[0, 8, 6, 4]`): kafatasi yenileme (tick) [kalite 1..3]
- `BEAM_EVERY` (`[0, 6, 4, 4]`): isin yenileme (tick)
- `BEAM_STEP` (`[0, 0.8, 0.55, 0.4]`): isin parcacik araligi (blok)

## İlgili rehberler
- [Çizim katmanları](../../rehberler/grafik/katmanlar.md)
- [Panel çizimi: gölge, çerçeve, başlık](../../rehberler/grafik/panel-cizimi.md)
