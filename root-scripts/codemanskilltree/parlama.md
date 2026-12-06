# codemanskilltree.js — parlama() (satır 1624)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
// Muhur acilinca ekranda kisa kizil/renkli parlama
function parlama(p, col, guc, sure) {
    var ck = onbellekOku(p);
    if (!ck.hud) return;
    ck.pn = ck.pn ? 0 : 1;               // ayni listeyi tekrar gonderince sequencer bastan baslamaz
    onbellekYaz(p, ck);
    var bas = argbInt(guc || 0x8c, col), son = argbInt(0, col), sr = sure || 14;
    hudParca(p, CFG.hudParlama, '{Name:"sequencer",Loop:1,List:[' +
        '{Morph:' + hudResim("beyaz", bas, 0) + ',Duration:0.0f,SetDuration:1b},' +
        '{Morph:' + hudResim("beyaz", son, sr) + ',Duration:' + sr + '.0f,SetDuration:1b},' +
        '{Morph:' + hudResim("beyaz", son, 0) + ',Duration:' + (72000 + ck.pn) + '.0f,SetDuration:1b,EndPoint:1b}]}');
}
```
