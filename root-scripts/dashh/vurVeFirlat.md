# dashh.js — vurVeFirlat() (satır 95)

[← dashh.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](vurVeFirlat-2.md)

```javascript
// ============================================================================
// YAKINDAKI DUSMANLARA HASAR + FIRLATMA (dogrudan entity API uzerinden)
// Komut (/effect) yerine bunu kullaniyoruz: oyuncu.setMotion() zaten
// ag_cek.txt'de kanitlanmis calisiyor, ayni metod entity'lerde de calismali.
// ============================================================================
function vurVeFirlat(oyuncu) {
    var world = oyuncu.getWorld();
    var pos = oyuncu.getPosition();

    // Yakindaki entity listesini almak icin birkac olasi API adini dene
    var yakinlar = null;
    try { yakinlar = world.getEntities(pos.x, pos.y, pos.z, HUCUM.HIT_RADIUS); } catch (e1) {}
    if (yakinlar === null) { try { yakinlar = world.getEntitiesInRadius(pos.x, pos.y, pos.z, HUCUM.HIT_RADIUS); } catch (e2) {} }
    if (yakinlar === null) { try { yakinlar = world.getEntitiesInRange(pos.x, pos.y, pos.z, HUCUM.HIT_RADIUS); } catch (e3) {} }
    if (yakinlar === null) { try { yakinlar = oyuncu.getNearbyEntities(HUCUM.HIT_RADIUS); } catch (e4) {} }

    if (yakinlar === null) {
        // Hicbir entity-arama fonksiyonu calismadi - konsola bir kere bilgi birak
        try { oyuncu.send("\u00A7c[HUCUM] Entity listesi al\u0131namad\u0131 (API uyumsuzlu\u011fu)."); } catch (e5) {}
        return;
    }

    for (var i = 0; i < yakinlar.length; i++) {
        var hedef = yakinlar[i];
        if (!hedef) continue;
```
