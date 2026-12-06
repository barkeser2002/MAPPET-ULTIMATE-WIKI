# codemanskilltree.js — cizAura() (satır 1451)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function cizAura(g, L, v) {
    var K = L.kar;
    if (!K) return;
    var say = 0;
    for (var i = 0; i < KADIM_IDLER.length; i++) if (v.acik[KADIM_IDLER[i]]) say++;
    var cx = K.x + K.w / 2, ayakY = K.y + K.h - 12, mh = K.h - 10;
    kutu(g, K.x + 2, K.y, K.w - 4, K.h, 0x900a0507);
    g.gradient(K.x + 2, K.y, K.w - 4, K.h, 0x00000000, renkA(TEMA.kan, 0x40, 0.5), true);
    if (say > 0) {
        var au = R(mh * (0.75 + say * 0.07));
        resimM(g, "ui/parilti", cx, K.y + mh * 0.5, au, renkA(TEMA.altin, 0x30 + say * 0x18, 1));
        if (say >= 3) resimM(g, "ui/dugum_cerceve", cx, K.y + mh * 0.5, R(mh * 0.8), renkA(TEMA.altin, 0x30 + (say - 3) * 0x20, 1));
        if (v.acik.zirve) resimM(g, "ui/parilti", cx, K.y + mh * 0.45, R(mh * 0.5), 0x70ffffff);
    }
    resim(g, "ui/parilti", R(cx - K.w * 0.4), ayakY - 4, R(K.w * 0.8), 9, say ? renkA(TEMA.altin, 0x80, 1) : 0x80b51e28);
    yaz(g, "KADIM " + say + "/6", cx, K.y + K.h - 9, say ? TEMA.altin2 : TEMA.silik, 0.5);
}
```
