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

Alanda sandık, fırın, tabela, kafa gibi veri tutan blok varsa `place` o blokta hata verir ve yapıştırma yarım kalır; böyle blokları alanın dışında bırak. Alandaki varlıklar da hedefe taşınmaz; yerlerinde kalır ama UUID'leri değişir.

## Örnek

```javascript
function main(c)
{
    // Hava bloklarını atla: hedefteki yapılar silinmesin
    c.getWorld().createSchematic().loadFromFile("ev").place(100, 64, 100, true, false);
}
```
