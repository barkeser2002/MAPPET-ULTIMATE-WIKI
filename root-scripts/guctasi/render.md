# guctasi.js — render() (satır 1487)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- cizim
function render(c, p)
{
    var X = makeX(c, p);
    var v = X.v;
    var energy = enLeft(X.st, X.cf, X.uid);
    var P = pGet(X.uid);
    var ui = mappet.createUI(c, "handler").background();
    var g = ui.graphics().id("g").rxy(0.5, 0.5).wh(PW, PH).anchor(0.5);

    drawFrame(g, X, energy);
    drawSidebar(g, ui, X, P);

    try
    {
        PAGE_FN[v.pg](X, g, ui, energy, P);
    }
    catch (err)
    {
        mappet.getLogger().error("G\u00dc\u00c7 sayfa hatas\u0131 (" + v.pg + "): " + err);
        T(g, "Bu sayfa y\u00fcklenirken bir hata olu\u015ftu: " + clip(err, 60), 316, 150, 0xff8a80, 0.5);
    }

    drawToast(g, X);

    v.msg = "";
    v.cur = X.cur;

    setView(X.name, v);
    p.openUI(ui);
}
```
