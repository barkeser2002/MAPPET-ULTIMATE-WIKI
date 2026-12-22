# amasyalienerjiisini.js — kureGorseli() (satır 986)

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

```javascript
function kureGorseli(w, cx, cy, cz, R, ayar, havuz, tt)
{
    var oran = clamp(havuz / AYAR.kalkanHavuz, 0, 1);
    var col = oran > 0.3 ? RENKLER[ayar.col].c : [1.0, 0.25, 0.2];
    var n = [0, 10, 18, 30][ayar.fx];

    // k\u00fcre y\u00fczeyi: rastgele noktalar + d\u00f6nen e\u015fit halkalar (hex hissi)
    for (var i = 0; i < n; i++)
    {
        var th = rnd(0, Math.PI * 2), ph = Math.acos(rnd(-1, 1));

        toz(w, cx + R * Math.sin(ph) * Math.cos(th), cy + R * Math.cos(ph), cz + R * Math.sin(ph) * Math.sin(th), col);
    }

    var halka = tt * 0.15;

    for (var k = 0; k < 12; k++)
    {
        var a = halka + k * Math.PI / 6;

        toz(w, cx + Math.cos(a) * R, cy + Math.sin(tt * 0.1) * R * 0.9, cz + Math.sin(a) * R, col);
    }

    // d\u00fc\u015f\u00fck dayan\u0131mda titre\u015fim
    if (oran < 0.3 && tt % 6 === 0) par(w, "crit", cx, cy, cz, 6, R * 0.6, R * 0.6, R * 0.6, 0.2);
}
```
