# IMappetSchematic.place

[← IMappetSchematic](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetSchematic place(int x, int y, int z, boolean replaceBlocks, boolean placeAir)
IMappetSchematic place(int x, int y, int z, boolean replaceBlocks)
IMappetSchematic place(int x, int y, int z)
```

Kopyayı verilen köşeye yapıştırır.

- `replaceBlocks`: hedefteki dolu blokların üstüne yazılsın mı (yoksa `true`)
- `placeAir`: kopyadaki hava blokları da konsun mu (yoksa `true`)

Sandık, fırın, tabela gibi veri tutan bloklar içindekilerle birlikte yapıştırılır. Alandaki varlıklar hedefe taşınmaz; yerlerinde kalır ama UUID'leri değişir.

**Not:** Mappet 1.3.21'den eski sürümlerde `place` veri tutan ilk blokta hata verir ve yapıştırma yarım kalır; orada böyle blokları alanın dışında bırak. O sürümlerde `saveToFile` ile kaydedilmiş dosyalarda sandık yeni sürümde de boş gelir; kopyayı yeniden kaydet.

## Örnek

```javascript
function main(c)
{
    // Hava bloklarını atla: hedefteki yapılar silinmesin
    c.getWorld().createSchematic().loadFromFile("ev").place(100, 64, 100, true, false);
}
```
