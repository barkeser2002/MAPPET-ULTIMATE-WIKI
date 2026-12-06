# Proje P1: Hafıza oyunu

[← Projeler](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/7 · [sonraki](hafiza-oyunu-2.md)

**Düzey:** proje · **Süre:** 2 saat · **Önce oku:** [oyun iskeleti](../../rehberler/oyunlar/oyun-iskeleti.md), [ızgara oyunu](../../rehberler/oyunlar/izgara-oyunu.md) · **Önceki:** [B7](../baslangic/ilk-menu.md), [İ3](../ileri/canli-menu.md)

## Ne yapacağız

16 kapalı karttan oluşan bir eş bulma oyunu. Oyuncu iki kart açar; eşse açık kalır, değilse kısa bir süre sonra kapanır. Sekiz çift bulununca oyun biter ve hamle sayısı rekorla karşılaştırılır.

## Tasarım

Oyunun tamamı tek bir durum nesnesidir:

- `kart`: 16 sayı, her biri 0 ile 7 arası bir sembol numarası (her sembolden iki tane).
- `es`: 16 sayı, bulunan kartlar için 1.
- `acik`: o an açık duran, henüz eşleşmemiş kartların sıra numaraları (en çok 2).
- `hamle`, `bulunan`: sayaçlar. `jeton`: oyunun kimliği; yeni oyunda artar.

Durum [geçici bellekte](../../rehberler/veri-saklama/gecici-bellek.md), rekor state'te durur. Ekran durumdan çizilir; hiçbir bilgi yalnızca ekranda yaşamaz.
