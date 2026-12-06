# test.js — appAbout() (satır 2807)

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](appAbout-2.md)

```javascript
function appAbout(G, p, st) {
    var t = st.tema;
    var lx = 22, ly = 66, lw = 300, lh = 336;
    var rx = 334, ry = 66, rw = 364, rh = 150;
    var bx = 334, by = 228, bw = 364, bh = 174;

    G.rect(lx, ly, lw, lh, t.cam2);
    G.rect(lx, ly, lw, 1, t.cizgi);
    G.rect(lx, ly, lw, 4, t.vurgu);

    G.rect(lx + lw / 2 - 34, ly + 20, 68, 56, renkAlpha(t.vurgu, 0x22));
    cerceve(G, lx + lw / 2 - 34, ly + 20, 68, 56, t.cizgi);
    ikon(G, "pc", lx + lw / 2 - 24, ly + 30, 48, t.vurgu2);

    G.text("EZOIC OS", lx + lw / 2, ly + 88, t.yazi, 0.5, 0);
    G.text("Surum " + CONFIG.surum, lx + lw / 2, ly + 104, t.vurgu2, 0.5, 0);
    G.text("RP Bilgisayar Sistemi", lx + lw / 2, ly + 118, t.soluk, 0.5, 0);

    G.rect(lx + 14, ly + 140, lw - 28, 1, t.cizgi);
    G.text("SISTEM BILESENLERI", lx + 16, ly + 150, t.soluk, 0, 0);

    var parcalar = [
        ["Islemci", "Mappet Script Engine"],
        ["Bellek", "Sunucu State"],
        ["Disk", "Global Storage"],
        ["Ekran", "720 x 460"],
        ["Ag", "Minecraft 1.12.2"]
    ];
    for (var i = 0; i < parcalar.length; i++) {
        var py = ly + 168 + i * 20;
        G.text(parcalar[i][0], lx + 18, py, t.soluk, 0, 0);
        G.text(parcalar[i][1], lx + lw - 18, py, t.yazi, 1, 0);
    }

    G.rect(lx + 14, ly + lh - 44, lw - 28, 1, t.cizgi);
    G.rect(lx + 18, ly + lh - 30, 6, 6, t.iyi);
    G.text("SISTEM HAZIR", lx + 30, ly + lh - 31, t.iyi, 0, 0);
    G.text("Cevrimici: " + String(ONLINE_SAYI), lx + lw - 18, ly + lh - 31, t.soluk, 1, 0);

    G.rect(rx, ry, rw, rh, t.cam2);
    G.rect(rx, ry, rw, 1, t.cizgi);
    G.text("HESAP", rx + 12, ry + 10, t.soluk, 0, 0);
    avatar(G, rx + 14, ry + 26, 48, pName(p), t);
    G.text(kisalt(pName(p), 24), rx + 76, ry + 30, t.yazi, 0, 0);
```
