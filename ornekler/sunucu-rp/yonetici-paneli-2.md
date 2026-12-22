# Örnek: Yönetici paneli

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/6 · [önceki](yonetici-paneli.md) · [sonraki](yonetici-paneli-3.md)

## Kod (devam)

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || String(c.getValue("message") || "").trim().toLowerCase() !== "!panel") return;

    c.cancel();

    if (!yetkili(p)) { p.send("§cBu komut için yetkin yok."); return; }

    var hepsi = c.getServer().getAllPlayers(), adlar = [], ui = mappet.createUI(c, "handler").background();

    for (var i = 0; i < hepsi.size(); i++) adlar.push(String(hepsi.get(i).getName()));

    adlar.sort();
    mappet.set("panel.liste." + p.getUniqueId(), adlar);          // ekrandaki sıra ile aynı liste

    ui.label("§6§lYÖNETİCİ PANELİ").rx(0.5, -150).ry(0.5, -100).wh(200, 14);
    ui.stringList(adlar).id("oyuncular").background().rx(0.5, -150).ry(0.5, -82).wh(140, 160);

    for (var j = 0; j < ISLER.length; j++) ui.button(ISLER[j].ad).id("is_" + ISLER[j].id).rx(0.5, 0).ry(0.5, -82 + j * 23).wh(150, 20);

    ui.textbox("100", 9).id("tutar").tooltip("Para tutarı").rx(0.5, 0).ry(0.5, 58).wh(150, 20);
    ui.label("§7Önce listeden oyuncu seç.").id("bilgi").rx(0.5, -150).ry(0.5, 84).wh(300, 14);

    p.openUI(ui, true);
}
```
