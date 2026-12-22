# athenaarena2.js — render() (satır 920)

[← athenaarena2.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- arayuz
function render(c, p, st, favs)
{
    var ui = mappet.createUI(c, "handler").background();

    ui.paused(false);

    drawBg(layer(ui, "as_bg"));
    drawSide(layer(ui, "as_side"), st, favs);

    var grid = layer(ui, "as_grid");
    var detail = layer(ui, "as_detail");

    drawGrid(grid, st, favs);

    if (st.view === "detail") drawDetail(detail, st, favs);

    grid.visible(st.view === "grid");
    detail.visible(st.view === "detail");

    st.ids = list(st.cat, favs);

    drawFx(layer(ui, "as_fx"), st, { ph: 0, tr: 12, tm: 12, kind: "intro" }, st.ids.length);
    drawTop(layer(ui, "as_top"), st, favs);

    ui.click().id("as_c").rxy(0.5, 0.5).wh(PW, PH).anchor(0.5);

    var root = ui.getCurrent();

    root.keybind(203, "left", "Sola");
    root.keybind(30, "left", "Sola");
    root.keybind(205, "right", "Saga");
    root.keybind(32, "right", "Saga");
    root.keybind(200, "up", "Yukari");
    root.keybind(17, "up", "Yukari");
    root.keybind(208, "down", "Asagi");
    root.keybind(31, "down", "Asagi");
    root.keybind(28, "ok", "Sec");
    root.keybind(57, "ok", "Sec");
    root.keybind(14, "back", "Geri");
    root.keybind(33, "fav", "Favori");
    root.keybind(47, "vw", "Gorunum");
    root.keybind(2, "c0", "Tumu");
    root.keybind(3, "c1", "Aksesuarlar");
    root.keybind(4, "c2", "Buyuk modeller");
    root.keybind(5, "c3", "Favoriler");
    root.keybind(15, "tab", "Kategori");

    save(nm(p), st);
    p.openUI(ui);
}
```
