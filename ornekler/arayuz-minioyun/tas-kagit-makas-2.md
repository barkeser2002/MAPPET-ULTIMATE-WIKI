# Örnek: Taş kağıt makas

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](tas-kagit-makas.md) · [sonraki](tas-kagit-makas-3.md)

## Kod (devam)

```javascript
function main(c)
{
    var p = c.getPlayer();                   // NPC'ye tıklanınca subject NPC'dir, bu yöntem oyuncuyu verir

    if (!p) return;

    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.column(5, 10);

    kutu.getCurrent().rxy(0.5, 0.5).wh(220, 104).anchor(0.5);
    kutu.label("§lTaş, kağıt, makas").h(14).labelAnchor(0.5, 0.5);
    kutu.label("Seçimini yap").id("sonuc").h(18).labelAnchor(0.5, 0.5);

    var satir = kutu.row(5);

    satir.getCurrent().h(24);

    for (var i = 0; i < AD.length; i++) satir.button(AD[i]).id("sec_" + i).h(24).background(RENK[i]);

    kutu.label(skor(p)).id("skor").h(14).labelAnchor(0.5, 0.5).color(0xaab2c4);
    p.openUI(ui);
}

function skor(p)
{
    var st = p.getStates();

    return "Sen " + st.getNumber("tkm_sen") + "  -  " + st.getNumber("tkm_rakip") + " Rakip";
}

function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var son = String(ctx.getLast() || "");

    if (son.indexOf("sec_") !== 0) return;

    var ben = Number(son.substring(4)), rakip = Math.floor(Math.random() * 3);
    var fark = (ben - rakip + 3) % 3;        // 0: berabere, 1: sen, 2: rakip kazandı
    var yazi = ["§eBerabere", "§aKazandın", "§cKaybettin"][fark];

    if (fark === 1) p.getStates().add("tkm_sen", 1);
    if (fark === 2) p.getStates().add("tkm_rakip", 1);

    ctx.get("sonuc").label(AD[ben] + " - " + AD[rakip] + ":  " + yazi);
    ctx.get("skor").label(skor(p));
    p.playStaticSound("minecraft:block.note.pling", 0.5, [1, 1.6, 0.6][fark]);
}
```
