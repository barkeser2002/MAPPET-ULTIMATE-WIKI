# test.js — appSettings() (satır 2682)

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](appSettings-2.md)

```javascript
function appSettings(G, p, st) {
    var t = st.tema;
    var sx = 22, sy = 66, sw = 150, sh = 336;
    var cx = 182, cy = 66, cw = 516, ch = 336;

    G.rect(sx, sy, sw, sh, t.cam2);
    G.rect(sx, sy, sw, 1, t.cizgi);
    G.text("AYARLAR", sx + 10, sy + 7, t.yazi, 0, 0);
    G.text("EzoicOS", sx + 10, sy + 20, t.soluk, 0, 0);
    G.rect(sx + 8, sy + 34, sw - 16, 1, t.cizgi);

    var sekmeler = ["Genel", "Gorunum", "Hesap", "Veriler", "Hakkinda"];
    for (var i = 0; i < sekmeler.length; i++) {
        var ty = sy + 42 + i * 30;
        var aktif = st.ayarTab === sekmeler[i];
        G.rect(sx + 8, ty, sw - 16, 26, aktif ? t.secim : t.cam);
        if (aktif) G.rect(sx + 8, ty, 3, 26, t.vurgu);
        G.text(sekmeler[i], sx + 18, ty + 9, aktif ? t.yazi : t.soluk, 0, 0);
        G.hit(sx + 8, ty, sw - 16, 26, "ayar_tab:" + sekmeler[i]);
    }

    G.rect(sx + 8, sy + sh - 58, sw - 16, 1, t.cizgi);
    G.text("v" + CONFIG.surum, sx + 10, sy + sh - 46, t.soluk, 0, 0);
    G.text("Mappet 1.12.2", sx + 10, sy + sh - 32, t.soluk, 0, 0);
    G.btn(sx + 8, sy + sh - 22, sw - 16, 16, "app:about", t.cam, "Bu Bilgisayar", t.yazi, t.cizgi);

    G.rect(cx, cy, cw, ch, t.cam2);
    G.rect(cx, cy, cw, 1, t.cizgi);
    G.text(st.ayarTab.toUpperCase(), cx + 14, cy + 10, t.yazi, 0, 0);
    G.rect(cx + 10, cy + 24, cw - 20, 1, t.cizgi);

    if (st.ayarTab === "Genel") {
        G.text("GENEL TERCIHLER", cx + 14, cy + 36, t.soluk, 0, 0);
        ayarSatir(G, cx + 10, cy + 50, cw - 20, "Bildirimler", "Chat ve sistem bildirimlerini goster.", st.ayar.bildirim !== false, "ayar_toggle:bildirim", t);
        ayarSatir(G, cx + 10, cy + 94, cw - 20, "24 Saat Formati", "Saati 24 saat formatinda goster.", st.ayar.saat24 !== false, "ayar_toggle:saat24", t);
```
