# Örnek: Başvuru formu

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/6 · [önceki](basvuru-formu-2.md) · [sonraki](basvuru-formu-4.md)

## Kod (devam)

```javascript
function main(c)
{
    var p = c.getPlayer();                   // NPC'ye tıklanınca subject NPC'dir, bu yöntem oyuncuyu verir

    if (!p) return;

    var onceki = kendi(hepsi(c), String(p.getName()));

    if (onceki && onceki.durum === "bekliyor") { p.send("§eBaşvurun inceleniyor."); return; }
    if (onceki && onceki.durum === "onay") { p.send("§aBaşvurun zaten onaylandı."); return; }

    var ui = mappet.createUI(c, "formIsle").background();

    pencere(ui, "BAŞVURU FORMU");
    yer(ui.label("Yaş").color(0xb8c0d0), 12, 28, 60, 10);
    yer(ui.trackpad(16).id("yas").limit(7, 99, true), 12, 40, 60, 18);
    yer(ui.label("Discord adı").color(0xb8c0d0), 84, 28, 100, 10);
    yer(ui.textbox("", 32).id("discord"), 84, 40, 184, 18);
    yer(ui.label("Deneyim").color(0xb8c0d0), 12, 64, 100, 10);
    yer(ui.stringList(DENEYIM, 0).id("deneyim").background(0xff141822), 12, 76, 110, 66);
    yer(ui.label("Neden katılmak istiyorsun?").color(0xb8c0d0), 134, 64, 140, 10);
    yer(ui.textarea("").id("neden").updateDelay(300), 134, 76, 134, 66);
    yer(ui.toggle("Kuralları okudum, kabul ediyorum", false).id("kural"), 12, 150, 256, 14);
    yer(ui.label("").id("hata").color(0xff6b5e), 12, 168, 256, 12);
    yer(ui.button("Gönder").id("gonder").background(0x2e7d32), 12, 186, 126, 20);
    yer(ui.button("Vazgeç").id("vazgec").background(0x4a5060), 142, 186, 126, 20);

    p.openUI(ui, true);                              // true: ilk değerler veride hazır olsun
}
```
