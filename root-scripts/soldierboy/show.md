# soldierboy.js — show() (satır 1624)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](show-2.md)

```javascript
function show(c, p, nav)
{
    var st = p.getStates();
    var ayar = ayarOku(st);
    var now = simdi();
    var S = new Shell(c, p, nav);
    var g = S.bg;
    var i;

    g.rect(0, 0, W, H, TH.bg, 0xfa);
    g.rect(0, 58, W, H - 58, TH.panel);
    g.grad(0, 0, W, 36, 0x13235a, 0x070a16);
    g.grad(0, 36, W / 3, 2, TH.navy, TH.blue);
    g.grad(W / 3, 36, W / 3, 2, TH.white, TH.white);
    g.grad(2 * W / 3, 36, W / 3, 2, TH.red, TH.red);

    // Soldier Boy kalkan amblemi
    g.circle(22, 18, 13, TH.white, 0xff);
    g.circle(22, 18, 11, TH.navy, 0xff);
    g.yildiz(22, 18, 8, TH.white, 0xff);

    g.text("SOLDIER BOY \u2022 N\u00dcKLEER SAL\u0130NIM", 44, 9, TH.yellow, 0);
    g.text("Radyasyon Deposu \u2022 Bile\u015fik V Yok Etme", 44, 22, TH.dim, 0);

    var kuy = kuyrukOku(p);
    var sd = sarjDevam(st);
    var durum = kuy.length > 0 ? "PATLAMA S\u00dcR\u00dcYOR" : (sd ? "\u015eARJ OLUYOR" : (cvYoksa(p) ? "G\u00dcC\u00dcN YOK" : "HAZIR"));
    var dr = kuy.length > 0 ? TH.red : (sd ? TH.yellow : (cvYoksa(p) ? TH.dim : TH.green));

    g.pill(W - 14, 13, durum, dr, 1);

    var x = 10;

    for (i = 0; i < TABLAR.length; i++)
    {
        var t = TABLAR[i], on = (nav.tab === t.id), w = tw(t.label) + 22;

        g.rect(x, 40, w, 18, on ? TH.card2 : 0x070810);
        g.rect(x, 40, w, 1, on ? TH.yellow : TH.border);

        if (on) g.rect(x, 57, w, 1, TH.yellow);

        g.text(t.label, x + w / 2, 45, on ? TH.yellow : TH.dim, 0.5);
        S.click("tab:" + t.id, x, 40, w, 18);
        x += w + 3;
    }

    g.rect(0, H - 20, W, 20, 0x04050a);
    g.rect(0, H - 20, W, 1, TH.border);
    g.text("\u2726 Athena Roleplay  \u2022  v1.0", W - 12, H - 14, TH.faint, 1);
```
