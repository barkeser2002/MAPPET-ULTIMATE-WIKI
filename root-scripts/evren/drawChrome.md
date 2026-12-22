# evren.js — drawChrome() (satır 1119)

[← evren.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](drawChrome-2.md)

```javascript
function drawChrome(S, c, p, nav)
{
    var g = S.bg;
    var name = String(p.getName());
    var f = facOf(c, name);

    g.rect(0, 0, W, H, TH.bg, 0xfa);
    g.rect(0, 58, W, H - 58, TH.panel);
    g.grad(0, 0, W, 36, 0x1d2550, 0x0f1430);
    g.grad(0, 36, W / 2, 2, TH.gold, TH.violet);
    g.grad(W / 2, 36, W / 2, 2, TH.violet, TH.cyan);

    g.text("\u2726 EVREN HAR\u0130TASI", 12, 8, TH.gold, 0);
    g.text("STRATEJ\u0130 MASASI", 12, 21, TH.dim, 0);

    g.text(name, W - 12, 8, TH.text, 1);

    if (f)
    {
        var fc = f.col;
        var ft = f.em + " " + f.n;

        g.rect(W - 12 - tw(ft) - 10, 20, tw(ft) + 10, 12, fc, 0x44);
        g.rect(W - 12 - tw(ft) - 10, 20, tw(ft) + 10, 1, fc, 0xaa);
        g.text(ft, W - 12 - tw(ft) / 2 - 5, 22, fc, 0.5);
    }
    else
    {
        g.text("Birliksiz", W - 12, 21, TH.dim, 1);
    }

    // sekmeler
    var x = 10, i;

    for (i = 0; i < TABS.length; i++)
    {
        var t = TABS[i];

        if (t.admin && !isAdmin(name)) continue;

        var on = (nav.scr === t.id);
        var w = tw(t.label) + 30;

        g.rect(x, 40, w, 18, on ? TH.card2 : 0x0d1124);
        g.rect(x, 40, w, 1, on ? TH.gold : TH.border);

        if (on) g.rect(x, 57, w, 1, TH.gold);

        g.text(String(t.key - 1), x + 7, 45, on ? TH.gold : TH.faint, 0);
        g.text(t.label, x + 18, 45, on ? TH.gold : TH.dim, 0);

        S.click("tab:" + t.id, x, 40, w, 18, "K\u0131sayol: " + (t.key - 1));
        S.key(t.key, "tab:" + t.id, t.label);

        x += w + 3;
    }
```
