# guas.js — main() (satır 427)

[← guas.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c) {
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    if (!sahipMi(p)) {
        p.send("§cBu güç menüsünü kullanamazsın.");
        return;
    }

    var ui = mappet.createUI(c, "supermenHandler")
        .background()
        .notClosable();

    var panel = ui.graphics().id("panel");
    panel.rxy(0.5, 0.5).wh(MW, MH).anchor(0.5);

    // Her satir icin, tam uzerine gelen gercek bir tiklama alani.
    // Hangi guce basildigi artik koordinat hesabiyla degil, dogrudan
    // bilesenin ID'si (guc_0, guc_1, ...) uzerinden anlasiliyor.
    for (var i = 0; i < GUCLER.length; i++) {
        var r = butonRect(i);
        var btn = ui.click().id("guc_" + i);

        btn.rx(0.5, r.x - MW / 2)
            .ry(0.5, r.y - MH / 2)
            .wh(r.w, r.h);
    }

    var kapat = ui.icon("close").id("kapat");

    kapat.rx(0.5, MW / 2 - 24)
        .ry(0.5, -MH / 2 + 6)
        .wh(20, 20)
        .tooltip("Kapat", 1);

    cizMenu(panel);
    p.openUI(ui);
}
```
