# test.js — appDesktop() (satır 1511)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function appDesktop(G, p, st) {
    var t = st.tema;
    var cw = 96, ch = 100;
    var x0 = 44, y0 = 44;

    for (var i = 0; i < DESK_IKONLAR.length; i++) {
        var ik = DESK_IKONLAR[i];
        var col = i % 4;
        var row = Math.floor(i / 4);
        var x = x0 + col * cw;
        var y = y0 + row * ch;
        var tehlike = ik.id === "kapat";

        G.rect(x + 3, y + 4, 64, 64, 0x33000000);
        G.rect(x, y, 64, 64, tehlike ? 0x33ff5555 : 0x22000000);
        G.rect(x, y, 64, 1, 0x2effffff);
        G.rect(x, y, 1, 64, 0x2effffff);
        G.rect(x, y + 63, 64, 1, 0x33000000);
        G.rect(x + 63, y, 1, 64, 0x33000000);
        ikon(G, ik.ikon, x + 18, y + 18, 28, tehlike ? 0xffff8a8a : t.vurgu2);

        G.text(ik.ad, x + 33, y + 71, 0xcc000000, 0.5, 0);
        G.text(ik.ad, x + 32, y + 70, 0xffffffff, 0.5, 0);

        if (tehlike) G.hit(x, y, 64, 84, "kapat");
        else if (ik.id === "about") G.hit(x, y, 64, 84, "about");
        else G.hit(x, y, 64, 84, "app:" + ik.id);
    }

    var bilgiX = W - 34;
    var online = 1;
    try { if (typeof ONLINE_SAYI === "number") online = ONLINE_SAYI; } catch (e) {}
    G.text(kisalt(pName(p), 20), bilgiX, 44, 0xffffffff, 1, 0);
    G.text("EzoicBook Pro", bilgiX, 58, 0xffd7e2ee, 1, 0);
    G.text(gunAdi() + ", " + tarihStr(), bilgiX, 72, 0xffb9c2cc, 1, 0);
    G.text(String(online) + " oyuncu cevrimici", bilgiX, 86, 0xff9bedf2, 1, 0);

    G.text("EZOIC OS  " + CONFIG.surum, W - 14, H - TASKH - 20, 0x22ffffff, 1, 0);
}
```
