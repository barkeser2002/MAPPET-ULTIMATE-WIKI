# kaosparcalama.js — show() (satır 1425)

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](show-2.md)

```javascript
function show(c, p, nav)
{
    var st = p.getStates();
    var ayar = ayarOku(st);
    var now = simdi();
    var S = new Shell(c, p, nav);
    var g = S.bg;
    var l = kayitOku(p);
    var i;

    g.rect(0, 0, W, H, TH.bg, 0xfa);
    g.rect(0, 58, W, H - 58, TH.panel);
    g.grad(0, 0, W, 36, 0x5a0a1c, 0x14060a);
    g.grad(0, 36, W / 2, 2, TH.dark, TH.red);
    g.grad(W / 2, 36, W / 2, 2, TH.red, TH.pink);

    g.muhur(20, 18, 11, TH.red, 0xff);
    g.circle(20, 18, 2, TH.pink, 0xff);
    g.text("KAOS B\u00dcY\u00dcS\u00dc", 42, 9, TH.red, 0);
    g.text("Telekinetik Par\u00e7alama \u2022 Scarlet Witch", 42, 22, TH.dim, 0);

    var aktif = l.length > 0;
    var bek = num(st, "zk_cd", 0) - now;
    var dur = aktif ? l.length + " KURBAN" : (bek > 0 ? "\u015eARJ " + Math.ceil(bek / 1000) + " sn" : "HAZIR");
    var dr = aktif ? TH.red : (bek > 0 ? TH.gold : TH.green);

    g.pill(W - 14, 13, dur, dr, 1);

    var x = 10;

    for (i = 0; i < TABLAR.length; i++)
    {
        var t = TABLAR[i], on = (nav.tab === t.id), w = tw(t.label) + 24;

        g.rect(x, 40, w, 18, on ? TH.card2 : 0x0a0306);
        g.rect(x, 40, w, 1, on ? TH.red : TH.border);

        if (on) g.rect(x, 57, w, 1, TH.red);

        g.text(t.label, x + w / 2, 45, on ? TH.red : TH.dim, 0.5);
        S.click("tab:" + t.id, x, 40, w, 18);
        x += w + 3;
    }

    g.rect(0, H - 20, W, 20, 0x070204);
    g.rect(0, H - 20, W, 1, TH.border);
    g.text("\u2726 Athena Roleplay  \u2022  v1.0", W - 12, H - 14, TH.faint, 1);

    var tt = nav.toast;
```
