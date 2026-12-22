# ezo7.js — enerjiToplama() (satır 1037)

[← ezo7.js](index.md) · [← Master](../../wiki.md)

```javascript
function enerjiToplama(w, p, tick) {
    var hand = elKonumu(p, false);
    var progress = Math.min(1, tick / 30);

    var radius = 0.12 + progress * 0.26;

    enerjiHalka(w, hand.x, hand.y, hand.z, radius, tick, 0, ACIK_YESIL);
    enerjiHalka(w, hand.x, hand.y, hand.z, radius, tick, 1, YESIL);
    enerjiHalka(w, hand.x, hand.y, hand.z, radius, tick, 2, KOYU_YESIL);

    enerjiKure(
        w,
        hand.x,
        hand.y,
        hand.z,
        0.08 + progress * 0.25,
        tick
    );

    for (var i = 0; i < 9; i++) {
        var a = tick * 0.25 + i * 0.7;
        var r = 0.8 - progress * 0.35;

        toz(
            w,
            hand.x + Math.cos(a) * r,
            hand.y + Math.sin(a * 1.7) * 0.4,
            hand.z + Math.sin(a) * r,
            i % 2 === 0 ? ACIK_YESIL : KOYU_YESIL,
            1
        );
    }

    return hand;
}
```
