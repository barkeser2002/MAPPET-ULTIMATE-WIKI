# NPCPolat.js — morphEkraniAc() (satır 2635)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](morphEkraniAc-2.md)

```javascript
// ---------------------------------------------------
//  2d) MORPH EKLE EKRANI (v15)
//  Morph kutusuna tıkla -> Blockbuster morph seçicisi açılır -> morph seç ->
//  "Kaydet". Kaydedilen morph botspawn! ile doğan her botta olur, yaşayan botlara da hemen uygulanır.
// ---------------------------------------------------
function morphEkraniAc(c)
{
    var player = c.getSubject();

    if (!yetkiVar(c, player))
    {
        player.send(HATA_YETKI);

        return;
    }

    var ui = mappet.createUI(c, "morphHandler").background();

    var baslik = ui.label("Morph Ekle");
    baslik.rxy(0.5, 0.5).ry(0.5, -104).wh(240, 20).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);
    baslik.color(0xffffff).background(0x88000000);

    var ipucu = ui.label("Kutuya tıkla ve morph seç (örn. tavşan)");
    ipucu.rxy(0.5, 0.5).ry(0.5, -84).wh(240, 14).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);
    ipucu.color(0xaaaaaa);

    // Daha önce kaydedilmiş morph varsa kutuda göster, yoksa Alex göster
    var kayitli = String(player.getStates().getString(KEY_MORPH));
    var onceki = null;

    if (kayitli !== "" && kayitli !== "null" && kayitli !== "undefined")
    {
        try { onceki = mappet.createMorph(kayitli); } catch (err) { onceki = null; }
    }

    if (onceki === null) onceki = mappet.createMorph("{Name:\"blockbuster.alex\"}");

    // editing = true  ->  kutuya tıklayınca Blockbuster morph seçicisi açılır
    var kutu = ui.morph(onceki, true);

    kutu.id("morph");
    kutu.rxy(0.5, 0.5).ry(0.5, -40).wh(120, 70).anchor(0.5, 0.5);

    try { kutu.editing(); } catch (err) {}
```
