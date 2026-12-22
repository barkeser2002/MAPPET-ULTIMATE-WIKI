# teknolojiamasyali.js — buildUI() (satır 1584)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function buildUI(c, s, st)
{
    var ui = mappet.createUI(c, "panel").background().paused(false);
    var g = drawFrame(ui);

    header(ui, st);
    sideTabs(ui, st);

    if (st.page === "tara") pageTara(ui, g, st);
    else if (st.page === "sistem") pageSistem(ui, g, st);
    else if (st.page === "robot") pageRobot(ui, g, st);
    else if (st.page === "siber") pageSiber(ui, g, st);
    else pageAyar(ui, g, st);

    var note = st.note !== "" ? st.note : "Sistem hazır.";

    st.note = "";
    footer(ui, note);

    return ui;
}
```
