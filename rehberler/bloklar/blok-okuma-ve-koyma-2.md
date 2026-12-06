# Rehber: Blok okuma ve koyma

[← Bloklar ve dünya](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](blok-okuma-ve-koyma.md)

```javascript
var KIRILMAZ = ["minecraft:bedrock", "minecraft:barrier", "minecraft:end_portal_frame",
    "minecraft:command_block", "minecraft:chain_command_block",
    "minecraft:repeating_command_block", "minecraft:structure_block"];

function kirilabilir(world, x, y, z)
{
    var b = world.getBlock(x, y, z);

    if (b === null || b.isAir()) return null;

    var id = String(b.getBlockId());

    if (KIRILMAZ.indexOf(id) >= 0) return null;
    if (id.indexOf("water") >= 0 || id.indexOf("lava") >= 0) return null;

    return b;
}
```

Dikkat edilecekler:

- Yükseklik 0 ile 255 arasındadır; dışına yazma.
- Yüklü olmayan bölgede `getBlock` hava döndürür. Uzak konumlarda "hava" sonucuna güvenme.
- Sandık, fırın gibi içi olan bloklarda içerik blok durumunda değil, ayrı bir kayıttadır. `setBlock` ile üstüne yazarsan içerik kaybolur, bkz. [düşen sandık](dusen-sandik.md).
- Tek tick'te binlerce blok değiştirmek sunucuyu takar; işi tick'lere böl, bkz. [küre ve dalga](kure-ve-dalga.md).

Kaynak scriptler: `nukleerpat.js`, `sentry_madde.js`, `havalinis.js`
