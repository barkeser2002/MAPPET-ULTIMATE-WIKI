# ezo8.js — nbtUret() (satır 539)

[← ezo8.js](index.md) · [← Master](../../wiki.md)

```javascript
function nbtUret(baz, P) {
    var don = uzuvDonusum(P);
    var parcalar = [];

    for (var i = 0; i < baz.limbler.length; i++) {
        var L = baz.limbler[i];
        var dn = don[L.ad];

        var p = L.p !== null ? L.p.slice() : null;
        var r = L.r !== null ? L.r.slice() : null;
        var s = L.s !== null ? L.s.slice() : null;
        var ek = L.ek.slice();

        if (dn !== undefined) {
            var br = L.r !== null ? L.r : [0, 0, 0];

            r = [
                br[0] * P.tb + dn.x,
                br[1] * P.tb + dn.y,
                br[2] * P.tb + dn.z
            ];

            if (L.ad === "anchor" && p !== null) {
                p[1] += P.ay;
            }

            if (dn.sabit) {
                var varMi = false;

                for (var k = 0; k < ek.length; k++) {
                    if (ek[k].indexOf("F:") === 0) {
                        varMi = true;
                    }
                }

                if (!varMi) ek.push("F:1b");
            }
        }

        var govde = [];

        if (p !== null) govde.push("P:[" + sayilar(p) + "]");
        if (r !== null) govde.push("R:[" + sayilar(r) + "]");
        if (s !== null) govde.push("S:[" + sayilar(s) + "]");

        for (var e = 0; e < ek.length; e++) {
            govde.push(ek[e]);
        }

        parcalar.push(L.ad + ":{" + govde.join(",") + "}");
    }

    return baz.once +
        "CustomPose:{Size:" + baz.size +
        ",Poses:{" + parcalar.join(",") + "}}" +
        (baz.virgul ? "," : "") +
        baz.sonra;
}
```
