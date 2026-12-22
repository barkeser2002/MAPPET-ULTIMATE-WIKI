# athenaarena.js — render() (satır 1050)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](render-2.md)

```javascript
    col.getCurrent().scroll().rx(0.5, -PW / 2 + 136).ry(0.5, -PH / 2 + 41).wh(PW - 144, PH - 68);

    try
    {
        PAGE_FN[v.pg](X, col);
    }
    catch (err)
    {
        mappet.getLogger().error("ARENA sayfa hatas\u0131 (" + v.pg + "): " + err);
        line(col, "Bu sayfa y\u00fcklenirken bir hata olu\u015ftu: " + err, 0xff8a80);
    }

    if (v.msg && String(v.msg).length > 0)
    {
        ui.label(v.msg).rx(0.5).ry(0.5, PH / 2 - 21).wh(PW - 24, 16).anchor(0.5, 0)
          .color(v.mok ? 0x69f0ae : 0xff8a80)
          .background(v.mok ? C(0xf0, 0x0b3d2b) : C(0xf0, 0x5a1414))
          .labelAnchor(0.5, 0.5);
    }

    ui.label("").id("mk").rx(0.5).ry(0.5, PH / 2 - 2).wh(1, 1);

    v.msg = "";
    v.cur = X.cur;

    setView(X.name, v);
    p.openUI(ui);
    ensureWatch(c, p);
}
```
