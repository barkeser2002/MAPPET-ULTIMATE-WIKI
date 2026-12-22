# sez.js — finalBaslat() (satır 712)

[← sez.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](finalBaslat.md) · [sonraki](finalBaslat-3.md)

```javascript
    var tok = String(Math.floor(Math.random() * 900000) + 100000);
    var S = {
        tok: tok, sel: selectorUret(test, test && sub ? pName(sub) : ""), test: test,
        cx: cen.x, cz: cen.z, gy: gy, sx: cen.x, sz: cen.z, sy: Math.min(gy + CONFIG.sahneYuk, 190),
        r0: Math.max(6, hedef.length * 0.45), r2: Math.max(14, hedef.length * 0.5),
        oyuncular: [], si: 0, st: 0, tick: 0, spin: 0, cisim: "yok", kontrol: false,
        doom: null, doomMorph: doomMorph, atmosfer: CONFIG.atmosfer,
        mak: { on: false, L: 0, spin: 0, hiz: 0.03, coreR: 1.5, c: [0.25, 0.85, 0.35], k: [0.3, 1.0, 0.5] },
        cam: { x: cen.x, y: gy + 10, z: cen.z, yaw: 0, pitch: 0 }
    };

    for (i = 0; i < hedef.length; i++) {
        var p = hedef[i], po = pozAl(p), gm = gameModeAl(p), mo = null;
        if (gm === 3) gm = 0;
        try { mo = p.getMorph(); } catch (e4) {}
        S.oyuncular.push({ ad: pName(p), x: po.x, y: po.y, z: po.z, yaw: yawAl(p), pitch: pitchAl(p), gm: gm, morph: mo });
    }
    S.sahneler = sahneleriKur(S);

    setStr("final_tok", tok);
    setStr("final_ts", String(nowMs()));

    if (S.atmosfer) {
        runCmd(c, "weather thunder 100000");
        runCmd(c, "time set 18000");
        runCmd(c, "gamerule doDaylightCycle false");
    }
    for (i = 0; i < hedef.length; i++) {
        gameModeKoy(c, hedef[i], 3);
        try { hedef[i].openUI(barUI(c)); } catch (e5) {}
    }
    if (sub && (muafMi(pName(sub)) || test)) mesajGonder(sub, "§a[Sezon Finali] " + (test ? "Deneme" : S.oyuncular.length + " oyuncuda") + " başlatıldı. Durdurmak için 'iptal'.");
```
