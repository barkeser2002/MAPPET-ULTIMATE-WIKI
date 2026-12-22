# spawn.js — show() (satır 1322)

[← spawn.js](index.md) · [← Master](../../wiki.md)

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
    g.grad(0, 0, W, 36, 0x0e3a1c, 0x040a06);
    g.grad(0, 36, W / 2, 2, TH.dgreen, TH.green);
    g.grad(W / 2, 36, W / 2, 2, TH.green, TH.orange);

    // mini kafatas logosu
    g.circle(22, 18, 12, TH.bone, 0xff);
    g.circle(17, 16, 3, 0x020402, 0xff);
    g.circle(27, 16, 3, 0x020402, 0xff);
    g.circle(17, 16, 1, TH.green, 0xff);
    g.circle(27, 16, 1, TH.green, 0xff);

    g.text("SPAWN \u2022 NECROPLASM", 44, 9, TH.green, 0);
    g.text("Cehennem Enerjisi \u2022 Hellfire", 44, 22, TH.dim, 0);

    var acik = auraAcik(st);
    var kuy = kuyrukOku(p).length;

    g.pill(W - 14, 13, acik ? "HELLSPAWN AKT\u0130F" : (kuy > 0 ? "G\u00dc\u00c7 AKT\u0130F" : "HAZIR"), acik ? TH.green : (kuy > 0 ? TH.orange : TH.dim), 1);

    var x = 10;

    for (i = 0; i < TABLAR.length; i++)
    {
        var t = TABLAR[i], on = (nav.tab === t.id), w = tw(t.label) + 24;

        g.rect(x, 40, w, 18, on ? TH.card2 : 0x040806);
        g.rect(x, 40, w, 1, on ? TH.green : TH.border);

        if (on) g.rect(x, 57, w, 1, TH.green);

        g.text(t.label, x + w / 2, 45, on ? TH.green : TH.dim, 0.5);
        S.click("tab:" + t.id, x, 40, w, 18);
        x += w + 3;
    }

    g.rect(0, H - 20, W, 20, 0x020403);
    g.rect(0, H - 20, W, 1, TH.border);
    g.text("\u2726 Athena Roleplay  \u2022  v1.0", W - 12, H - 14, TH.faint, 1);

    var tt = nav.toast;
```
