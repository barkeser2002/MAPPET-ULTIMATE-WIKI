# ezo3.js — enerjiToplamaEfekti() (satır 871)

[← ezo3.js](index.md) · [← Master](../../wiki.md)

```javascript
function enerjiToplamaEfekti(w, p, tick) {
    var hand = elKonumu(p);

    var progress = tick / CONFIG.sarjTick;
    var radius = 0.12 + progress * 0.29;
    var ballRadius = 0.08 + progress * 0.29;

    // Üç eksende dönen enerji halkaları

    enerjiHalka(w, hand.x, hand.y, hand.z, radius, tick, 0, ACIK_YESIL);
    enerjiHalka(w, hand.x, hand.y, hand.z, radius, tick, 1, YESIL);
    enerjiHalka(w, hand.x, hand.y, hand.z, radius, tick, 2, KOYU_YESIL);

    // Ortadaki küre

    enerjiKure(
        w,
        hand.x,
        hand.y,
        hand.z,
        ballRadius,
        tick
    );

    // Enerjiyi elin çevresine çeken spiral

    for (var i = 0; i < 10; i++) {
        var a = tick * 0.28 + i * 0.628;
        var r = 0.85 - progress * 0.45;

        var sx = hand.x + Math.cos(a) * r;
        var sy = hand.y + Math.sin(a * 1.8) * 0.5;
        var sz = hand.z + Math.sin(a) * r;

        toz(
            w, sx, sy, sz,
            i % 2 === 0 ? ACIK_YESIL : KOYU_YESIL,
            1
        );
    }

    // Elden küreye doğru enerji akışı

    var origin = konum(p);

    for (var j = 0; j < 5; j++) {
        var k = j / 5;

        toz(
            w,
            lerp(origin.x, hand.x, k),
            lerp(origin.y + 1.45, hand.y, k),
            lerp(origin.z, hand.z, k),
            KOYU_YESIL,
            1
        );
    }
}
```
