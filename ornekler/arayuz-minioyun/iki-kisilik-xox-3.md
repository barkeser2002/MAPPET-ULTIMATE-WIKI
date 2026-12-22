# Örnek: İki kişilik XOX

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/7 · [önceki](iki-kisilik-xox-2.md) · [sonraki](iki-kisilik-xox-4.md)

## Kod (devam)

```javascript
function davetIsle(c)
{
    var p = c.getSubject(), ctx = p.getUIContext();

    if (!ctx || ctx.isClosed() || String(ctx.getLast()) !== "davet") return;

    var ad = String(ctx.getData().getString("oyuncu") || ""), hedef = ad === "" ? null : c.getServer().getPlayer(ad);

    p.closeUI();

    if (!hedef) return;

    var acik = hedef.getUIContext();

    if (acik && !acik.isClosed()) { p.send("§e" + ad + " şu an başka bir menüde, sonra dene."); return; }

    mappet.set("xox2.davet." + ad, JSON.stringify({ kimden: String(p.getName()), bitis: Date.now() + DAVET_SN * 1000 }));

    var ui = mappet.createUI(c, "cevapIsle").background();
    var kutu = ui.column(5, 10);

    kutu.getCurrent().rxy(0.5, 0.5).wh(220, 62).anchor(0.5);
    kutu.label("§e" + p.getName() + "§r seni XOX oynamaya çağırıyor").h(14).labelAnchor(0.5, 0.5);

    var satir = kutu.row(5);

    satir.getCurrent().h(20);
    satir.button("Oyna").id("kabul").h(20).background(0x2f8f5b);
    satir.button("Şimdi olmaz").id("ret").h(20).background(0x5a2b2b);
    hedef.openUI(ui);
    p.send("§7Davet gönderildi: §f" + ad);
}
```
