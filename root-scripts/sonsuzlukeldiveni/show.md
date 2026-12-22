# sonsuzlukeldiveni.js — show() (satır 1429)

[← sonsuzlukeldiveni.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](show-2.md)

```javascript
function show(c, p, nav)
{
    var st = ST(c);
    var ayar = ayarOku(st);
    var now = simdi();
    var S = new Shell(c, p, nav);
    var g = S.bg;
    var seq = dget(c, "ts.seq", null);
    var i;

    g.rect(0, 0, W, H, TH.bg, 0xfa);
    g.rect(0, 58, W, H - 58, TH.panel);
    g.grad(0, 0, W, 36, 0x3a2306, 0x0d0708);
    g.grad(0, 36, W / 2, 2, TH.deep, TH.gold);
    g.grad(W / 2, 36, W / 2, 2, TH.gold, TH.light);

    for (i = 0; i < 6; i++) g.tas(20 + i * 13, 18, 4, TASLAR[i].renk, true);

    g.text("SONSUZLUK ELD\u0130VEN\u0130", 102, 9, TH.gold, 0);
    g.text("Thanos \u015eaklatmas\u0131 \u2022 Infinity Gauntlet", 102, 22, TH.dim, 0);

    var tak = takiliSay(p);
    var durum = seq !== null ? "\u015eAKLATMA S\u00dcR\u00dcYOR" : (ayar.pro ? "PROVA MODU" : (tak === 6 ? "ELD\u0130VEN HAZIR" : tak + "/6 TA\u015e"));
    var dr = seq !== null ? TH.red : (ayar.pro ? TH.cyan : (tak === 6 ? TH.gold : TH.dim));

    g.pill(W - 14, 13, durum, dr, 1);

    var x = 10;

    for (i = 0; i < TABLAR.length; i++)
    {
        var t = TABLAR[i], on = (nav.tab === t.id), w = tw(t.label) + 24;

        g.rect(x, 40, w, 18, on ? TH.card2 : 0x0a060d);
        g.rect(x, 40, w, 1, on ? TH.gold : TH.border);

        if (on) g.rect(x, 57, w, 1, TH.gold);

        g.text(t.label, x + w / 2, 45, on ? TH.gold : TH.dim, 0.5);
        S.click("tab:" + t.id, x, 40, w, 18);
        x += w + 3;
    }

    g.rect(0, H - 20, W, 20, 0x08050a);
    g.rect(0, H - 20, W, 1, TH.border);
    g.text("\u2726 Athena Roleplay  \u2022  v1.0", W - 12, H - 14, TH.faint, 1);

    var tt = nav.toast;
```
