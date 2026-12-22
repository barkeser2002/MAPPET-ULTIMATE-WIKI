# amasyalienerjiisini.js — show() (satır 1262)

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](show-2.md)

```javascript
function show(c, p, nav)
{
    var st = p.getStates();
    var ayar = ayarOku(st);
    var mk = isaretOku(st);
    var now = simdi();
    var tt = 0;

    try { tt = Number(p.getWorld().getTotalTime()); } catch (err) { }

    var S = new Shell(c, p);
    var g = S.bg;
    var enerji = enerjiOku(st);
    var ks = kalkanDurumu(st);
    var kalanSk = Math.max(0, Math.ceil((num(st, "eb_skc", 0) - now) / 1000));

    if (ks === 2 && kalanSk === 0) { st.setNumber("eb_sk", 0); ks = 0; }

    // --- \u00e7er\u00e7eve
    g.rect(0, 0, W, H, TH.bg, 0xfa);
    g.rect(0, 58, W, H - 58, TH.panel);
    g.grad(0, 0, W, 36, 0x0e3a5c, 0x07121e);
    g.grad(0, 36, W / 2, 2, TH.blue, TH.cyan);
    g.grad(W / 2, 36, W / 2, 2, TH.cyan, TH.green);

    g.text("\u26a1 ENERGY BEAM", 14, 9, TH.cyan, 0);
    g.text("Enerji I\u015f\u0131n\u0131 & Enerji Kalkan\u0131", 14, 23, TH.dim, 0);

    var durum = ks === 1 ? "KALKAN A\u00c7IK" : (ks === 2 ? "KALKAN K\u0130R\u0130K" : (mk.length > 0 ? "H\u0130ZALANDI" : "HAZIR"));
    var dr = ks === 1 ? TH.cyan : (ks === 2 ? TH.red : (mk.length > 0 ? TH.gold : TH.green));

    g.pill(W - 14, 13, durum, dr, 1);

    var x = 10;

    for (var i = 0; i < TABLAR.length; i++)
    {
        var t = TABLAR[i], on = (nav.tab === t.id), w = tw(t.label) + 24;

        g.rect(x, 40, w, 18, on ? TH.card2 : 0x08101a);
        g.rect(x, 40, w, 1, on ? TH.cyan : TH.border);

        if (on) g.rect(x, 57, w, 1, TH.cyan);

        g.text(t.label, x + w / 2, 45, on ? TH.cyan : TH.dim, 0.5);
        S.click("tab:" + t.id, x, 40, w, 18);
        x += w + 3;
    }
```
