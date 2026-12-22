# viltrumpat.js — triggerStructuredExplosion() (satır 69)

[← viltrumpat.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](triggerStructuredExplosion-2.md)

```javascript
/**
 * 5x5 Genişlikte Tabanı Rastgele Derinleşen TNT Tipi Çukur Hesabı
 */
function triggerStructuredExplosion(c, targetX, targetY, targetZ) {
    var world = c.getWorld();
    var size = SPELL_CONFIG.SIZE_RADIUS; 
    var maxDepth = SPELL_CONFIG.MAX_DEPTH;
    
    var minY = 999, maxY = -999;
    var blocks = []; 
    var idMap = {}, idList = [];

    var tx = Math.floor(targetX), ty = Math.floor(targetY), tz = Math.floor(targetZ);

    // 5x5 Kalıbı İçerisinde Taramayı Başlat (-2'den +2'ye)
    for (var dx = -size; dx <= size; dx++) {
        for (var dz = -size; dz <= size; dz++) {
            
            // TNT Gibi Rastgele Derinlik (Merkeze yakın yerler daha derin, kenarlar daha sığ)
            var randVal = Math.random();
            var randomDepth = maxDepth;

            // Kenarlarda ve köşelerde derinliğin rastgele azalma şansı
            if (Math.abs(dx) === size || Math.abs(dz) === size) {
                if (randVal < 0.4) randomDepth = maxDepth - 2;      // 2 blok derinlik
                else if (randVal < 0.8) randomDepth = maxDepth - 1; // 3 blok derinlik
            } else {
                if (randVal < 0.25) randomDepth = maxDepth - 1;     // Orta kısımlar 3-4 blok arası
            }

            for (var dy = 0; dy > -randomDepth; dy--) {
                var bx_block = tx + dx;
                var by_block = ty + dy;
                var bz_block = tz + dz;
```
