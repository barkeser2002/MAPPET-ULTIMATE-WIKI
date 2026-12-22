# ScriptBox

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Eksenlere paralel kutu: bölge denetimi ve blok arama için. Alanları `minX`, `minY`, `minZ`, `maxX`, `maxY`, `maxZ`.

- Nasıl alınır: `mappet.box(minX, minY, minZ, maxX, maxY, maxZ)`, `varlik.getBoundingBox()`
- [Tam örnek](_giris.md)
- Özgün İngilizce Javadoc: [ai/api/ScriptBox.txt](../../ai/api/ScriptBox.txt)

## Denetim

- [`contains`](contains.md): Nokta kutunun içinde mi (kenarlar dahil), söyler
- [`isColliding`](isColliding.md): İki kutu kesişiyor mu, söyler

## Değiştirme ve arama

- [`offset`](offset.md): Kutuyu verilen kadar kaydırır
- [`getBlocksPositions`](getBlocksPositions.md): Kutudaki, verilen blok durumuyla aynı olan bütün blokların konumlarını liste olarak döndürür
