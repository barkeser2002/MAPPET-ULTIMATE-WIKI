# codemanskilltree.js — duzenHesapla() (satır 711)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  DUZEN  (panel ekrana gore: 400x230 .. 640x360 GUI piksel)
// =====================================================================
function duzenHesapla(ekran) {
    var sw = ekran ? ekran.w : 426, sh = ekran ? ekran.h : 240;
    var L = { W: cift(sinir(sw - 10, 400, 640)), H: cift(sinir(sh - 10, 230, 360)), HH: 26, M: 6, LW: 60 };
    if (CFG.dokular) L.LW = L.W < 440 ? 62 : 70;
    L.CW = L.W < 480 ? 140 : (L.W < 560 ? 156 : 176);
    L.lx = L.M; L.ly = L.HH + 4; L.lh = L.H - L.ly - L.M;
    L.cx = L.W - L.M - L.CW; L.cy = L.ly; L.ch = L.lh;
    L.tx = L.lx + L.LW + L.M; L.ty = L.ly; L.tw = L.cx - L.M - L.tx; L.th = L.lh;
    L.iadeH = 18;
    L.sekH = Math.min(22, Math.floor((L.lh - L.iadeH - 4 - 7) / 8));
    L.acBtn = { x: L.cx + 6, y: L.cy + L.ch - 26, w: L.CW - 12, h: 20 };
    // KADIM sekmesi ile HARITA arasindaki bosluk: karakter onizlemesi
    var kAlt = sekmeY(L, 6) + L.sekH + 3, hUst = sekmeY(L, 7) - 3;
    L.kar = (CFG.karakter && hUst - kAlt >= 40) ? { x: L.lx, y: kAlt, w: L.LW, h: hUst - kAlt } : null;
    return L;
}
```
