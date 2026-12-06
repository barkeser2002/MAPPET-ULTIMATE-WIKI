# test.js — appPaint() (satır 2059)

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](appPaint-2.md)

```javascript
function appPaint(G, p, st) {
    var t = st.tema;
    var toolX = 22, toolY = 66, toolW = 150, toolH = 336;
    var cx = 180, cy = 94, cw = 384, ch = 256;

    G.rect(toolX, toolY, toolW, toolH, t.cam2);
    G.rect(toolX, toolY, toolW, 1, t.cizgi);
    G.text("ARACLAR", toolX + 10, toolY + 7, t.yazi, 0, 0);
    G.text("EzoicPaint", toolX + 10, toolY + 20, t.soluk, 0, 0);
    G.rect(toolX + 8, toolY + 34, toolW - 16, 1, t.cizgi);

    var araclar = [
        ["firca", "Firca"], ["silgi", "Silgi"], ["doldur", "Doldur"],
        ["cizgi", "Cizgi"], ["secici", "Secici"]
    ];
    for (var i = 0; i < araclar.length; i++) {
        var ay = toolY + 42 + i * 22;
        var aktif = st.paintAlet === araclar[i][0];
        G.rect(toolX + 8, ay, toolW - 16, 20, aktif ? t.vurgu : t.cam);
        if (aktif) G.rect(toolX + 8, ay, 3, 20, t.vurgu2);
        G.text(araclar[i][1], toolX + 18, ay + 6, aktif ? t.yazi : t.soluk, 0, 0);
        G.hit(toolX + 8, ay, toolW - 16, 20, "paint_tool:" + araclar[i][0]);
    }

    G.text("FIRCA BOYUTU", toolX + 10, toolY + 156, t.soluk, 0, 0);
    for (var b = 1; b <= 3; b++) {
        var bx = toolX + 8 + (b - 1) * 30;
        var baktif = st.paintFirca === b;
        G.btn(bx, toolY + 168, 24, 20, "paint_brush:" + b, baktif ? t.vurgu : t.cam, String(b) + "x", baktif ? t.yazi : t.soluk, t.cizgi);
    }

    G.text("RENKLER", toolX + 10, toolY + 196, t.soluk, 0, 0);
    for (var r = 0; r < RENKLER.length; r++) {
        var rx = toolX + 8 + (r % 4) * 19;
        var ry = toolY + 208 + Math.floor(r / 4) * 17;
        if (st.paintRenk === RENKLER[r]) {
            G.rect(rx - 2, ry - 2, 20, 20, t.yazi);
        }
        G.rect(rx, ry, 16, 16, RENKLER[r]);
        G.rect(rx, ry, 16, 1, 0x33ffffff);
        G.hit(rx, ry, 16, 16, "paint_color:" + RENKLER[r]);
```
