# zamantasi.js — buildUI() (satır 1812)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function buildUI(c, s, st)
{
    var ui = mappet.createUI(c, "panel").background().paused(false);
    var g = drawFrame(ui);

    header(ui, st, s.getName());
    sideTabs(ui, st);

    if (st.page === "akis") pageAkis(ui, g, st);
    else if (st.page === "geri") pageGeri(ui, g, st);
    else if (st.page === "dongu") pageDongu(ui, g, st);
    else pageAyar(ui, g, st);

    mkLabel(ui, "Hazır.", "status", 12, 215, PW - 24, 14, 0xc8ffc8);

    return ui;
}
```
