# itaatamasyali.js — panelAc() (satır 973)

[← itaatamasyali.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](panelAc-2.md)

```javascript
function panelAc(c, p, nav)
{
    var ayar = A;
    var liste = kayitOku(c);
    var now = simdi();
    var S = new Shell(c, p, nav);
    var g = S.bg;
    var adet = sayiAnahtar(liste);
    var i;

    g.rect(0, 0, W, H, TH.bg, 0xfa);
    g.rect(0, 58, W, H - 58, TH.panel);
    g.grad(0, 0, W, 36, 0x3a2306, 0x0d0708);
    g.grad(0, 36, W / 2, 2, TH.deep, TH.gold);
    g.grad(W / 2, 36, W / 2, 2, TH.gold, TH.light);

    // tac logosu
    g.rect(10, 18, 24, 6, TH.gold);
    g.rect(10, 11, 4, 8, TH.gold);
    g.rect(20, 8, 4, 12, TH.gold);
    g.rect(30, 11, 4, 8, TH.gold);
    g.rect(21, 20, 2, 2, TH.crimson);

    g.text("\u0130TAAT", 44, 9, TH.gold, 0);
    g.text("OyuncuAdi'ya \u00d6zel Sayg\u0131 G\u00fcc\u00fc", 44, 22, TH.dim, 0);
    g.pill(W - 14, 13, adet > 0 ? adet + " K\u0130\u015e\u0130 E\u011e\u0130K" : "HAZIR", adet > 0 ? TH.gold : TH.green, 1);

    var x = 10;

    for (i = 0; i < TABLAR.length; i++)
    {
        var t = TABLAR[i], on = (nav.tab === t.id), w = tw(t.label) + 24;

        g.rect(x, 40, w, 18, on ? TH.card2 : 0x0a060f);
        g.rect(x, 40, w, 1, on ? TH.gold : TH.border);

        if (on) g.rect(x, 57, w, 1, TH.gold);

        g.text(t.label, x + w / 2, 45, on ? TH.gold : TH.dim, 0.5);
        S.click("tab:" + t.id, x, 40, w, 18);
        x += w + 3;
    }

    g.rect(0, H - 20, W, 20, 0x08050c);
    g.rect(0, H - 20, W, 1, TH.border);
    g.text("\u2726 Athena Roleplay  \u2022  v2.0", W - 12, H - 14, TH.faint, 1);

    var tt = nav.toast;

    if (tt && now - tt.ts < 8000) g.text(tt.t, 12, H - 14, tt.c === undefined ? TH.green : tt.c, 0);
    else g.text("ESC ile kapat  \u2022  SHIFT + kullan = bu panel", 12, H - 14, TH.faint, 0);
```
