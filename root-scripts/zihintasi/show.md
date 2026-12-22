# zihintasi.js — show() (satır 1301)

[← zihintasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function show(c, p, nav)
{
    var st = p.getStates();
    var ayar = ayarOku(st);
    var now = simdi();
    var S = new Shell(c, p, nav);
    var g = S.bg;
    var holds = tutOku(p);
    var i;

    // --- \u00e7er\u00e7eve
    g.rect(0, 0, W, H, TH.bg, 0xfa);
    g.rect(0, 58, W, H - 58, TH.panel);
    g.grad(0, 0, W, 36, 0x4a3600, 0x0e0a04);
    g.grad(0, 36, W / 2, 2, TH.deep, TH.gold);
    g.grad(W / 2, 36, W / 2, 2, TH.gold, TH.light);

    g.gem(26, 18, 11, 0.8);
    g.text("Z\u0130H\u0130N TA\u015eI", 46, 9, TH.gold, 0);
    g.text("Sonsuzluk Ta\u015f\u0131 \u2022 Mind Stone", 46, 22, TH.dim, 0);

    var durum = kalkanVar(st) ? "KALKAN A\u00c7IK" : (holds.length > 0 ? holds.length + " Z\u0130H\u0130N ETK\u0130DE" : "HAZIR");
    var dr = kalkanVar(st) ? TH.cyan : (holds.length > 0 ? TH.orange : TH.green);

    g.pill(W - 14, 13, durum, dr, 1);

    var x = 10;

    for (i = 0; i < TABLAR.length; i++)
    {
        var t = TABLAR[i], on = (nav.tab === t.id), w = tw(t.label) + 24;

        g.rect(x, 40, w, 18, on ? TH.card2 : 0x0b0710);
        g.rect(x, 40, w, 1, on ? TH.gold : TH.border);

        if (on) g.rect(x, 57, w, 1, TH.gold);

        g.text(t.label, x + w / 2, 45, on ? TH.gold : TH.dim, 0.5);
        S.click("tab:" + t.id, x, 40, w, 18);
        x += w + 3;
    }

    g.rect(0, H - 20, W, 20, 0x09060c);
    g.rect(0, H - 20, W, 1, TH.border);
    g.text("\u2726 Athena Roleplay  \u2022  v1.0", W - 12, H - 14, TH.faint, 1);

    var tt = nav.toast;

    if (tt && now - tt.ts < 8000) g.text(tt.t, 12, H - 14, tt.c === undefined ? TH.green : tt.c, 0);
    else g.text("ESC ile kapat", 12, H - 14, TH.faint, 0);

    if (nav.tab === "set") ekranAyar(S, ayar);
    else if (nav.tab === "guide") ekranRehber(S);
    else ekranGuc(S, c, p, st, ayar, holds, now);

    p.openUI(S.ui);
}
```
