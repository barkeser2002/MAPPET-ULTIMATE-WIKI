# satranc.js — main() (satır 353)

[← satranc.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](main-2.md)

```javascript
function main(c)
{
    var states = c.getSubject().getStates();
    var tahta = yeniTahta();
    states.setString("tahta", tahtaToString(tahta));
    states.setString("sira", "B");
    states.setString("secili", "-1");
    states.setString("enPasant", "-1");
    states.setString("durum", "oyun");

    var ui = mappet.createUI(c, "handler").background().notClosable();

    var statusBar = ui.graphics().id("statusBar");
    statusBar.rx(0.5, -CW/2).ry(0.5, -CH/2 - GAP - TOP_H).wh(CW, TOP_H);

    var board = ui.graphics().id("board");
    board.rxy(0.5, 0.5).wh(CW, CH).anchor(0.5);

    var click = ui.click().id("click");
    click.rxy(0.5, 0.5).wh(CW, CH).anchor(0.5).updateDelay(0);

    var btnY = CH / 2 + GAP + 4;
    ui.button("Yeni Oyun").id("yeni").rx(0.5, -CW/2+4).ry(0.5, btnY).wh(80, 20);
    ui.icon("close").id("kapat").rx(0.5, CW/2-26).ry(0.5, btnY).wh(20, 20).tooltip("Kapat", 1);

    statusBar.rect(0, 0, CW, TOP_H, PANEL);
    statusBar.rect(0, TOP_H-1, CW, 1, LINE);
    statusBar.text("E-Chess", 8, 8, TEXT, 0.0, 0.0);
    statusBar.text("Senin siran (Beyaz)", CW/2, 8, 0xffffffff, 0.5, 0.0);

    board.rect(0, 0, CW, CH, BG);
    var ox = 10, oy = 10;
    for (var r = 0; r < 8; r++)
    {
        for (var c2 = 0; c2 < 8; c2++)
        {
            var x = ox + c2 * CELL;
            var y = oy + r * CELL;
            var i = idx(r, c2);
            var kareRenk = (r + c2) % 2 === 0 ? KARE_A : KARE_B;
            board.rect(x, y, CELL, CELL, kareRenk);
            var tas = tahta[i];
            if (tas !== "")
            {
                var bgRenk = tas.charAt(0) === "B" ? TAS_BG_B : TAS_BG_S;
```
