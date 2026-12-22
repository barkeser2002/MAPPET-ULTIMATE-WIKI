# NPCPolat.js — esyaEkraniAc() (satır 2369)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](esyaEkraniAc-2.md)

```javascript
// ---------------------------------------------------
//  2c) BOTA EŞYA / ZIRH VER EKRANI (v9)
//  Bir slota tıkla -> Mappet eşya seçicisi açılır (envanterin burada görünür) ->
//  eşyayı seç. İstediğin kadar slot doldur, sonra "Aktar!" -> yeşil "Kaydedildi!" yazar.
//  Slotlar: Eşya (elde tutulur), Kask, Göğüs, Bacak, Bot
// ---------------------------------------------------
function esyaEkraniAc(c)
{
    var player = c.getSubject();

    if (!yetkiVar(c, player))
    {
        player.send(HATA_YETKI);

        return;
    }

    var ui = mappet.createUI(c, "esyaHandler").background();

    var baslik = ui.label("Bota Eşya ve Zırh Ver");
    baslik.rxy(0.5, 0.5).ry(0.5, -70).wh(260, 20).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);
    baslik.color(0xffffff).background(0x88000000);

    var ipucu = ui.label("Slota tıkla ve envanterinden eşyayı seç");
    ipucu.rxy(0.5, 0.5).ry(0.5, -48).wh(260, 14).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);
    ipucu.color(0xaaaaaa);

    var etiketler = ["Eşya", "Kask", "Göğüs", "Bacak", "Bot"];
    var kit = botKit(player);

    for (var i = 0; i < SLOTLAR.length; i++)
    {
        var sx = (i - 2) * 50; // 5 slot yan yana, ortada

        var et = ui.label(etiketler[i]);
        et.rx(0.5, sx).ry(0.5, -30).wh(46, 12).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);
        et.color(0xffffff);

        // Slota tıklayınca envanterin açılır, eşya seçersin
        var slot = ui.item().id(SLOTLAR[i].id);
        slot.rx(0.5, sx).ry(0.5, -10).wh(24, 24).anchor(0.5, 0.5);
        slot.tooltip(SLOTLAR[i].ad + ": tıkla ve envanterinden seç", 0);
```
