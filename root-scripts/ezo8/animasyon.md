# ezo8.js — animasyon() (satır 949)

[← ezo8.js](index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](animasyon-2.md)

```javascript
function animasyon(c, d) {
    var w = c.getWorld();

    var sahip = oyuncuBul(c, w, d.sahip);
    var hedef = oyuncuBul(c, w, d.hedef);

    if (!hedef || !sahip) {
        if (hedef) morphUygula(hedef, d.hedefBase);
        if (sahip) morphUygula(sahip, d.sahipBase);

        durumTemizle(sahip, hedef, d);
        return;
    }

    var tick = d.tick;

    var fallEnd = CONFIG.dusmeTick;
    var sitStart = fallEnd;
    var sitEnd = sitStart + CONFIG.oturmaTick;
    var sitHoldEnd = sitEnd + CONFIG.oturmaBekleme;
    var standEnd = sitHoldEnd + CONFIG.ayagaKalkmaTick;

    // =============================================
    // 1. AŞAMA
    // HEDEF YERE DÜŞER
    // DOOM ELİNİ İNDİRİR
    // =============================================

    if (tick <= fallEnd) {
        var k = tick / fallEnd;

        // Hızlanarak yere düşüş.

        var fall = k * k;

        var y = lerp(
            d.baslangic.y,
            d.zemin.y,
            fall
        );

        if (tick < fallEnd) {
            y += Math.sin(k * Math.PI) * CONFIG.dusmeTitresimi;
        } else {
            y = d.zemin.y;
        }

        try {
            hedef.setMotion(0, 0, 0);
            hedef.setPosition(d.zemin.x, y, d.zemin.z);
        } catch (e) {}

        // Hedefin düşerken çırpınması.

        var P1 = dusmePozu(tick);

        morphUygula(
            hedef,
            nbtUret(d.hedefBaz, P1)
        );

        // Boğaz enerjisi çözülür.

        if (tick < 8) {
            bogazEfekti(w, hedef, tick);
        }

        // Doom'un eli aşağı iner.

        var ownerP = doomKolIndir(k);
```
