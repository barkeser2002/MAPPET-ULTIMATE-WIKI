# TP.js — main() (satır 6)

[← TP.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](main-2.md)

```javascript
function main(c) {
    var p  = c.getSubject();
    var ui = mappet.createUI(c, "tpHandler").background();
    var root = ui.getCurrent();

    root.rxy(0.5, 0.5).wh(300, 220).anchor(0.5, 0.5);

   
    ui.graphics().rect(0, 0, 300, 28, 0xCC0B1020)
        .rxy(0, 0).wh(300, 28).anchor(0, 0);
    ui.graphics().rect(0, 0, 300, 1, 0xFF22D3EE)
        .rxy(0, 0).wh(300, 1).anchor(0, 0).y(28);

   
    ui.graphics().rect(0, 0, 24, 24, 0xFF0F1D3A).rxy(0,0).wh(24,24).anchor(0,0).x(6).y(2);
    ui.graphics().rect(0, 0, 22, 22, 0xFF14233F).rxy(0,0).wh(22,22).anchor(0,0).x(7).y(3);
    ui.graphics().rect(0, 0, 2, 16, 0xFF7DD3FC).rxy(0,0).wh(2,16).anchor(0,0).x(17).y(6);
    ui.graphics().rect(0, 0, 6, 2,  0xFF38BDF8).rxy(0,0).wh(6,2).anchor(0,0).x(15).y(10);
    ui.graphics().rect(0, 0, 10, 2, 0xFF22D3EE).rxy(0,0).wh(10,2).anchor(0,0).x(13).y(14);
    ui.graphics().rect(0, 0, 14, 2, 0xFF0EA5E9).rxy(0,0).wh(14,2).anchor(0,0).x(11).y(18);

    ui.label("§b§lAthena Studios §f§lTP §7V2")
        .rxy(0, 0).wh(240, 24).anchor(0, 0).x(36).y(4)
        .labelAnchor(0, 0.5);


    ui.label("§7Işınlanmak istediğin oyuncunun adı:")
        .rxy(0.5, 0.18).wh(280, 14).anchor(0.5, 0)
        .labelAnchor(0.5, 0.5);

    ui.textbox("", 32).id("isim")
        .rxy(0.5, 0.27).wh(260, 22).anchor(0.5, 0)
        .tooltip("Tam oyuncu adını yaz", 1);

    ui.button("§a§lTP OL").id("tpbtn")
        .rxy(0.5, 0.42).wh(260, 22).anchor(0.5, 0)
        .tooltip("Yazdığın oyuncuya ışınlan", 1);

    ui.button("§e§l/BACK §7- Önceki Konum").id("backbtn")
        .rxy(0.5, 0.56).wh(260, 18).anchor(0.5, 0)
        .tooltip("Son ışınlanmadan önceki konumuna dön", 1);
```
