# codemanskilltree.js — cizArkaD() (satır 1142)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function cizArkaD(g, L) {
    var W = L.W, hud = !!L.hud;
    // HUD yoksa (sahne dosyasi bulunamadi / kapali) gokyuzunu panelin kendisi cizer
    if (!hud) resim(g, "hud/gokyuzu", 0, 0, W, L.H, 0xffa8a0a0);
    // ust bant + logo
    resim(g, "ui/baslik_bandi", 0, 0, W, L.HH + 3);
    resim(g, "ui/logo", 2, 0, L.HH * 4, L.HH);
    if (W >= 520) resim(g, "ui/altbaslik", L.HH * 4 + 6, R(L.HH / 2 - 5), 96, 9);
    // sekme sutunu
    kutu(g, L.lx - 1, L.ly + 3, L.LW + 2, L.lh - 6, 0xff0c0607);   // chat/hotbar arkadan sizmasin
    resim(g, "ui/kart", L.lx - 3, L.ly, L.LW + 6, L.lh);
    // agac alani: HUD varsa ince bir perde, yoksa sabit ay + muhur
    var ust = hud ? 0x58 : 0x70, alt = hud ? 0x88 : 0xa8;
    g.gradient(L.tx, L.ty, L.tw, L.th, argb(ust, 12, 3, 6), argb(alt, 4, 1, 2));
    if (!hud) {
        var m = Math.min(L.tw, L.th);
        resimM(g, "hud/ay", L.tx + L.tw / 2, L.ty + L.th * 0.36, m * 0.7, 0x99ffffff);
        resimM(g, "hud/muhur", L.tx + L.tw / 2, L.ty + L.th / 2 + 6, m * 0.98, 0x55ffffff);
    }
    kutu(g, L.tx, L.ty, L.tw, 1, 0x70d8a84e);
    kutu(g, L.tx, L.ty + L.th - 1, L.tw, 1, 0x50d8a84e);
    // detay karti
    kutu(g, L.cx + 2, L.cy + 3, L.CW - 4, L.ch - 6, 0xff0c0607);
    resim(g, "ui/kart", L.cx, L.cy, L.CW, L.ch);
    kutu(g, L.cx, L.cy, L.CW, 1, 0x99d8a84e);
    kutu(g, L.cx, L.cy + L.ch - 1, L.CW, 1, 0x99d8a84e);
    kutu(g, L.cx, L.cy, 1, L.ch, 0x66d8a84e);
    kutu(g, L.cx + L.CW - 1, L.cy, 1, L.ch, 0x66d8a84e);
    var k = 14;
    resim(g, "ui/kose_1", L.cx - 2, L.cy - 2, k, k);
    resim(g, "ui/kose_2", L.cx + L.CW - k + 2, L.cy - 2, k, k);
    resim(g, "ui/kose_3", L.cx - 2, L.cy + L.ch - k + 2, k, k);
    resim(g, "ui/kose_4", L.cx + L.CW - k + 2, L.cy + L.ch - k + 2, k, k);
}
```
