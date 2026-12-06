# codemanskilltree.js — zirveSinema() (satır 1597)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function zirveSinema(p, col) {
    var ck = onbellekOku(p);
    if (!ck.hud) return;
    ck.zn = ck.zn ? 0 : 1;
    onbellekYaz(p, ck);
    var bitis = (72000 + ck.zn) + '.0f,SetDuration:1b,EndPoint:1b}';
    // ay: 12 tick'te renklenir, 70 tick kalir, 30 tick'te soner
    var a0 = argbInt(0, col), a1 = argbInt(0xe6, col);
    hudParca(p, CFG.hudZirveAy, '{Name:"sequencer",Loop:1,List:[' +
        '{Morph:' + poseResim("ay_beyaz", a0, 0, 1.0, 0) + ',Duration:0.0f,SetDuration:1b},' +
        '{Morph:' + poseResim("ay_beyaz", a1, 0, 1.06, 12) + ',Duration:12.0f,SetDuration:1b},' +
        '{Morph:' + poseResim("ay_beyaz", a1, 0, 1.0, 70) + ',Duration:70.0f,SetDuration:1b},' +
        '{Morph:' + poseResim("ay_beyaz", a0, 0, 1.0, 30) + ',Duration:30.0f,SetDuration:1b},' +
        '{Morph:' + poseResim("ay_beyaz", a0, 0, 1.0, 0) + ',Duration:' + bitis + ']}');
    // muhur: 4 tick'te 120 derece (saniyede 1.5 tur), parlayip soner
    var liste = '{Morph:' + poseResim("muhur_beyaz", a0, 0, 1.0, 0) + ',Duration:0.0f,SetDuration:1b}';
    var adim = 26;
    for (var i = 1; i <= adim; i++) {
        var al = i <= 3 ? i / 3 : (i > adim - 6 ? (adim - i) / 6 : 1);
        var ol = (1 + 0.12 * Math.min(1, i / 4)).toFixed(3);
        liste += ',{Morph:' + poseResim("muhur_beyaz", argbInt(R(0xd0 * al), col), i * 120, ol, 4) + ',Duration:4.0f,SetDuration:1b}';
    }
    liste += ',{Morph:' + poseResim("muhur_beyaz", a0, adim * 120, 1.0, 0) + ',Duration:' + bitis;
    hudParca(p, CFG.hudZirveMuhur, '{Name:"sequencer",Loop:1,List:[' + liste + ']}');
    parlama(p, col, 0xd8, 30);
}
```
