# ezo9.js — doomPozu() (satır 411)

[← ezo9.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](doomPozu-2.md)

```javascript
function doomPozu(faz, t) {
    var P = bosPoz();
    P.tb = 1;

    if (faz === "enerji") {
        // Sağ kol akıcı şekilde yukarı kalkar, dirsek/omuz doğal açıyla enerjiye odaklanır
        var k = yumusat(t);
        P.rax = lerp(0, 146, k);
        P.ray = lerp(0, 18, k);
        P.raz = lerp(0, 22, k);
        P.lax = lerp(0, 14, k);
        P.laz = lerp(0, -10, k);
        P.bx  = lerp(0, -3, k);
        P.hx  = lerp(0, -10, k);
    } else if (faz === "saplama") {
        // Kol ileri/gövdeye kararlı bir kavisle girer
        var ks = yumusat(easeIn(t));
        P.rax = lerp(146, 84, ks);
        P.ray = lerp(18, 8, ks);
        P.raz = lerp(22, 10, ks);
        P.lax = lerp(14, -12, ks);
        P.bx  = lerp(-3, 10, ks);
        P.by  = lerp(0, 8, ks);
        P.hx  = lerp(-10, 4, ks);
    } else if (faz === "sagCek") {
        // Sağ kol yatay düzlemde akıcı şekilde sağa açılır ve iskeleti çeker
        var kc = yumusat(t);
        var yay = Math.sin(kc * Math.PI) * 10;
        P.rax = lerp(84, 72, kc) + yay * 0.4;
        P.ray = lerp(8, 76, kc);
        P.raz = lerp(10, -28, kc);
        P.lax = lerp(-12, 18, kc);
        P.bx  = lerp(10, 4, kc);
        P.by  = lerp(8, 18, kc);
        P.hx  = lerp(4, -8, kc);
    } else if (faz === "solTutGotur") {
        // Sağ kol yerine dönerken sol kol akıcı şekilde hedefi kavrayıp sola taşır
        var kg = yumusat(t);
        P.rax = lerp(72, 0, kg);
        P.ray = lerp(76, 0, kg);
        P.raz = lerp(-28, 0, kg);
        P.lax = lerp(18, 82, kg);
        P.lay = lerp(0, -42, kg);
        P.laz = lerp(0, 18, kg);
        P.bx  = lerp(4, -6, kg);
        P.by  = lerp(18, -14, kg);
```
