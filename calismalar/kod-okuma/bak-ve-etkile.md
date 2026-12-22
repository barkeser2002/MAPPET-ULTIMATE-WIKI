# Kod okuma K6: Beş kısa script (bak ve etkile)

[← Kod okuma](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](bak-ve-etkile-2.md)

**Düzey:** başlangıç · **Süre:** 20 dk · **Scriptler:** [FarawayKick](../../scripts/FarawayKick/index.md), [AbstDmg](../../scripts/AbstDmg/index.md), [BakBana](../../scripts/BakBana/index.md), [DeicideFreeze](../../scripts/DeicideFreeze/index.md), [DeicideUnFreeze](../../scripts/DeicideUnFreeze/index.md) · **Önce yap:** [B6](../baslangic/baktigin-blok.md)

İlk kez başkasının kodunu okuyorsan buradan başla. Beş scriptin hepsi bir ekrana sığar; ilk ikisi neredeyse aynıdır.

## Sorular

1. FarawayKick ile AbstDmg'yi yan yana aç. Hangi satırlar aynı? Scriptin asıl işi kaç satır?
2. FarawayKick'te arka arkaya dört `if ... return` var. Her biri hangi durumu eliyor? Biri silinirse ne olur?
3. FarawayKick'i kim çalıştırabilir? Kodda bunu söyleyen satır hangisi?
4. AbstDmg hedefi öldürebilir mi? Üst üste beş kez kullanılınca 20 canlı hedefin canı kaç olur?
5. AbstDmg vuruş sayılır mı? Zırh, geri itme, hasar tetikleyicisi devreye girer mi?
6. BakBana'da `dx` neden `sourcePos.x - targetPos.x`, tersi değil? `dy` hesabına göz yüksekliği neden katılmış?
7. BakBana'nın son iki satırındaki sayılar aynı sırada mı yazılmış?
8. DeicideFreeze oyuncuyu ne kadar süre dondurur? Oyuncu çıkıp girerse ne olur?
