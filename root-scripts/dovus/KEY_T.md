# dovus.js — KEY_T() (satır 388)

[← dovus.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](KEY_T-2.md)

```javascript
function KEY_T(faint) {
    var f = TE + faint;
    return [
        KF(0, 1.8, 0, 0, 0, "guard"), KF(24, 1.5, -0.3, 0, 0, "guard"), KF(40, 1.2, -0.2, 0, 0, "guard"),
        KF(47, 1.0, 0, 0, 0, "punchWind"), KF(50, 0.35, 0, 0, 0, "punchHit", "o"),
        KF(60, 0.4, 0, 0, 0, "punchHit"), KF(63, 0.45, 0, 0, 0, "punchHit"),
        KF(64, 0.8, 0, 0, 0, "staggerBack"), KF(71, 3.0, 0.2, 0.05, 0, "staggerBack", "o"),
        KF(77, 3.0, 0.2, 0, 0, "guard"), KF(84, 2.9, 0, 0, 0, "growl"), KF(98, 2.9, 0, 0, 0, "growl"),
        KF(100, 2.8, 0, 0, 0, "sprint"), KF(106, 1.5, 0, 0, 0, "sprint", "l"),
        KF(108, 1.3, 0, 0.45, 0, "flyKick", "o"), KF(114, 0.55, 0, 0.7, 0, "flyKick", "l"), KF(117, 0.55, 0, 0.7, 0, "flyKick"),
        KF(121, 0.25, 0, 0, 0, "land", "i"), KF(128, 0.2, 0, 0, 0, "taunt"), KF(140, 0.2, 0, 0, 0, "taunt"),
        KF(142, 0.1, 0, 0, 0, "walkMenace"), KF(165, -2.5, 0, 0, 0, "walkMenace", "l"),
        KF(168, -2.5, 0, 0, 0, "stompWind"), KF(172, -2.5, 0, 0, 0, "stompWind"),
        KF(174, -2.5, 0, 0, 0, "stompHit", "o"), KF(186, -2.5, 0, 0, 0, "stompHit"),
        KF(194, -2.5, 0, 0, 0, "guard"), KF(200, -2.5, 0, 0, 0, "guard"),
        KF(204, -2.5, 0, 0, 0, "bodyHit", "o"), KF(207, -2.2, 0, 0, 0, "bodyHit"), KF(211, -2.2, 0, 0, 0, "bodyHit"),
        KF(212, -2.2, 0, 0, 0, "headSnap", "o"), KF(216, -2.0, -0.35, 0, 0, "headSnap"),
        KF(220, -2.0, -0.3, 0, 0, "dazed"), KF(222, -2.0, -0.3, 0, 0, "dazed"),
        KF(223, -2.0, -0.3, 0.2, 0, "launched", "o"), KF(228, -1.8, -0.3, 2.4, 0, "launched", "o"),
        KF(232, -1.7, -0.3, 2.8, 0, "tumble"),
        KF(246, 4.4, 0, 0, 0, "knockdown", "l", 0.8),
        KF(250, 4.4, 0, 0, 0, "knockdown"), KF(262, 4.4, 0, 0, 0, "halfUp", "o"), KF(284, 4.4, 0, 0, 0, "halfUp"),
```
