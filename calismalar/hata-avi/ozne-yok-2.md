# Hata avı H2: Komut bloğundan çalışınca çöken script

[← Hata avı](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](ozne-yok.md)

## Ders

- Her giriş fonksiyonunun ilk iki satırı: özneyi al, oyuncu değilse çık. Bu wiki'deki bütün çözümler böyle başlar.
- Script hem oyuncu hem NPC için anlamlıysa dallan: `if (p.isPlayer()) ... else if (p.isNPC()) ...`.
- NPC tetikleyicisinde oyuncuya ulaşmak için özneye değil object'e bak: çoğu NPC tetikleyicisinde NPC özne, etkileşen oyuncu object olur. `c.getPlayer()` ikisinden oyuncu olanı verir.
