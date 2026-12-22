# ezo7.js — doomChokeLoop() (satır 1100)

[← ezo7.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](doomChokeLoop-2.md)

```javascript
function doomChokeLoop(c, d) {
    var w = c.getWorld();

    var p = oyuncuBul(c, w, d.sahip);
    var target = oyuncuBul(c, w, d.hedef);

    if (!p || !target) {
        if (p) morphUygula(p, d.sahipBase);

        if (target) morphUygula(target, d.hedefBase);

        durumTemizle(p, target, d);
        return;
    }

    if (AKTIF_KISILER[d.sahip] !== d.token) return;

    var ts = target.getStates();

    // Serbest bırakma scripti devreye girdiyse dur.

    if (String(ts.getString(ST_RELEASE)) === "1") {
        delete AKTIF_KISILER[d.sahip];
        return;
    }

    if (String(ts.getString(ST_TOKEN)) !== d.token) {
        delete AKTIF_KISILER[d.sahip];
        return;
    }

    var t = d.tick;

    var uzatmaBitis = CONFIG.kolUzatmaTick;
    var kaldirmaBaslangic = uzatmaBitis;
    var kaldirmaBitis = kaldirmaBaslangic + CONFIG.aniKaldirmaTick;

    // ==================================================
    // 1. AŞAMA
    // SAĞ KOL HEDEFE UZANIR
    // ==================================================

    if (t <= uzatmaBitis) {
        var P1 = casterUzat(t / uzatmaBitis);

        morphUygula(
            p,
            nbtUret(d.sahipBaz, P1)
        );

        var hand1 = kolEnerjisi(w, p, t, false);

        if (t % 2 === 0) {
            toz(
                w,
                hand1.x,
                hand1.y,
                hand1.z,
                ACIK_YESIL,
                3
            );
        }

        // Hedef ellerini boğazına götürür.

        var targetP1 = hedefBogazPoz(
            t,
            t / 12
        );

        morphUygula(
            target,
            nbtUret(d.hedefBaz, targetP1)
        );
```
