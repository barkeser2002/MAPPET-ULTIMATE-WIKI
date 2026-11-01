# EPaints.js — EPaint() (satır 88)

[← EPaints.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](EPaint-2.md)

```javascript
function EPaint(c)
{
    var ui = c.getSubject().getUIContext();
    if (!ui || ui.isClosed()) return;

    var last = ui.getLast();
    var states = c.getSubject().getStates();
    var data = ui.getData();

    // Araçlar
    if (last === "kalem") states.setString("mod", "kalem");
    if (last === "silgi") states.setString("mod", "silgi");

    if (last === "temizle") {
        var canvas = ui.get("canvas");
        canvas.removeAll();
        canvas.rect(0, 0, CW, CH, BG);
        states.setNumber("lastX", -1);
        states.setNumber("lastY", -1);
        return;
    }
    if (last === "kapat") {
        c.getSubject().closeUI();
        return;
    }

    // Boyut
    if (last === "size_s") states.setString("size", "s");
    if (last === "size_m") states.setString("size", "m");
    if (last === "size_l") states.setString("size", "l");
    if (last === "size_x") states.setString("size", "x");

    // ===================== RENK SEÇİMİ =====================
    if (last === "click")
    {
        var list = data.getList("click");
        if (list.size() < 5) return;

        var x = Math.floor(list.getFloat(0));
        var y = Math.floor(list.getFloat(1));

        // Renk paleti tıklama kontrolü (alt kısım)
        if (y > CH + 20 && y < CH + PAL_H + 40)
        {
            var palStartX = CW/2 - (COLORS.length * 26 / 2);
            var index = Math.floor((x - palStartX) / 26);
            
            if (index >= 0 && index < COLORS.length)
            {
                states.setString("renk", COLORS[index][2]);
                states.setString("mod", "kalem");
                return;
            }
        }
```
