# codemanskilltree.js — haritaEtiketleri() (satır 1278)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
// Haritada her kolun ucuna dal adi (ilerleme ile)
function haritaEtiketleri(g, L, v, G) {
    var kok = G.byId.kok;
    if (!kok) return;
    for (var b = 0; b < SIRA.length; b++) {
        var k = SIRA[b], son = G.byId[k + "9"];
        if (!son) continue;
        var dx = son.x - kok.x, dy = son.y - kok.y, uz = Math.sqrt(dx * dx + dy * dy) || 1;
        var x = son.x + dx / uz * 22, y = son.y + dy / uz * 14 - 4;
        var et = DALLAR[k].kisa, w = mGen(et);
        x = sinir(x, L.tx + 6 + w / 2, L.tx + L.tw - 6 - w / 2);
        y = sinir(y, L.ty + 16, L.ty + L.th - 24);
        var say = 0;
        for (var t = 1; t <= 9; t++) if (v.acik[k + t]) say++;
        kutu(g, R(x - w / 2 - 3), R(y - 2), w + 6, 11, 0xa0100809);
        kutu(g, R(x - w / 2 - 3), R(y + 9), w + 6, 2, renkA(DALLAR[k].col, 0x70, 0.35));
        if (say) kutu(g, R(x - w / 2 - 3), R(y + 9), Math.max(2, R((w + 6) * say / 9)), 2, DALLAR[k].col);
        yaz(g, et, R(x), R(y), renkA(DALLAR[k].col, 255, say ? 1 : 0.7), 0.5);
    }
}
```
