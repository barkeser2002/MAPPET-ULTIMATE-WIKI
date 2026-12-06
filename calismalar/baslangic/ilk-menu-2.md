# Çalışma B7: İlk menü: not defteri

[← Başlangıç](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](ilk-menu.md) · [sonraki](ilk-menu-3.md)

## Çözüm

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    ac(c, p);
}

function ac(c, p)
{
    var kayitli = String(p.getStates().getString("not_metin"));
    var ui = mappet.createUI(c, "handler").background();

    ui.label("Not defteri").rx(0.5, -90).ry(0.5, -40).wh(180, 14).labelAnchor(0.5, 0.5);
    ui.textbox(kayitli, 60).id("metin").rx(0.5, -90).ry(0.5, -20).wh(180, 20);
    ui.button("Kaydet").id("kaydet").rx(0.5, -90).ry(0.5, 6).wh(88, 20);
    ui.button("Sil").id("sil").rx(0.5, 2).ry(0.5, 6).wh(88, 20);

    p.openUI(ui, true);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var son = String(ctx.getLast());
    var st = p.getStates();

    if (son === "kaydet")
    {
        var metin = String(ctx.getData().getString("metin")).trim();

        if (metin.length === 0) { p.sendActionBar("§cBoş not kaydedilmez."); return; }

        st.setString("not_metin", metin);
        p.closeUI();
        p.sendActionBar("§aNot kaydedildi.");
    }
    else if (son === "sil")
    {
        st.reset("not_metin");
        ac(c, p);                          // menüyü boş kutuyla yeniden aç
        p.sendActionBar("§7Not silindi.");
    }
}
```
