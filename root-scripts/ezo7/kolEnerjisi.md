# ezo7.js — kolEnerjisi() (satır 928)

[← ezo7.js](index.md) · [← Master](../../wiki.md)

```javascript
function kolEnerjisi(w, p, tick, kalkik) {
    var shoulder = omuzKonumu(p);
    var hand = elKonumu(p, kalkik);

    for (var i = 0; i < 8; i++) {
        var k = i / 8;

        var x = lerp(shoulder.x, hand.x, k);
        var y = lerp(shoulder.y, hand.y, k);
        var z = lerp(shoulder.z, hand.z, k);

        var wave = Math.sin(tick * 0.35 + i * 0.7) * 0.04;

        toz(
            w,
            x + wave,
            y,
            z - wave,
            i % 2 === 0 ? YESIL : ACIK_YESIL,
            1
        );
    }

    toz(w, hand.x, hand.y, hand.z, ACIK_YESIL, 3);

    return hand;
}
```
