# spawnpelerin.js — show() (satır 1581)

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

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
    g.grad(0, 0, W, 36, 0x5a0a10, 0x120507);
    g.grad(0, 36, W / 2, 2, TH.dark, TH.red);
    g.grad(W / 2, 36, W / 2, 2, TH.red, TH.green);

    // maske logosu
    g.circle(22, 18, 13, TH.red, 0xff);
    g.circle(22, 18, 11, 0x060304, 0xff);
    g.rect(15, 15, 5, 3, TH.green);
    g.rect(25, 15, 5, 3, TH.green);

    g.text("SPAWN \u2022 LEETHA", 44, 9, TH.red, 0);
    g.text("Simbiyotik Kost\u00fcm \u2022 Hellspawn", 44, 22, TH.dim, 0);

    var acik = kostumAcik(st);
    var durum = acik ? FORM[ayar.form].ad.toUpperCase() : "UYUYOR";
    var dr = acik ? TH.red : TH.dim;

    g.pill(W - 14, 13, durum, dr, 1);

    var x = 10;

    for (i = 0; i < TABLAR.length; i++)
    {
        var t = TABLAR[i], on = (nav.tab === t.id), w = tw(t.label) + 24;

        g.rect(x, 40, w, 18, on ? TH.card2 : 0x080304);
        g.rect(x, 40, w, 1, on ? TH.red : TH.border);

        if (on) g.rect(x, 57, w, 1, TH.red);

        g.text(t.label, x + w / 2, 45, on ? TH.red : TH.dim, 0.5);
        S.click("tab:" + t.id, x, 40, w, 18);
        x += w + 3;
    }

    g.rect(0, H - 20, W, 20, 0x060203);
    g.rect(0, H - 20, W, 1, TH.border);
    g.text("\u2726 Athena Roleplay  \u2022  v1.0", W - 12, H - 14, TH.faint, 1);

    var tt = nav.toast;

    if (tt && now - tt.ts < 8000) g.text(tt.t, 12, H - 14, tt.c === undefined ? TH.green : tt.c, 0);
    else g.text("ESC ile kapat", 12, H - 14, TH.faint, 0);

    if (nav.tab === "set") ekranAyar(S, ayar);
    else if (nav.tab === "guide") ekranRehber(S);
    else ekranKostum(S, c, p, st, ayar, acik, now);

    p.openUI(S.ui);
}
```
