# doom.js — yetEsyaNbt() (satır 2183)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Yetenek esyasi (mappet:custom_item, ikon = doku kutuphanesindeki resim)
function yetEsyaNbt(id, adet, kalanTick)
{
    var y = cubukBilgi(id);
    var veri = "{yet:" + snbtYazi(id) + "}";
    var ad = turRenk(y.tur) + "\u00a7l" + y.ad + (kalanTick > 0 ? " \u00a7c" + sureYaz(kalanTick) : "");
    var lore = [turRenk(y.tur) + y.bedel + " " + turAdi(y.tur) + (y.bekleme ? " \u00a78| \u00a77bekleme " + sureYaz(y.bekleme) : "")];
    var satir = sar(y.bilgi, 180);

    for (var i = 0; i < satir.length && i < 3; i++) lore.push("\u00a77" + satir[i]);

    lore.push("\u00a78Sag tik: kullan  |  Q: secim menusu");

    if (id === "ucus" || id === "bot" || id === "tk") lore.push("\u00a78SHIFT + sag tik: " + (id === "ucus" ? "hiz kademesi" : (id === "bot" ? "botlari geri cagir" : "firlat")));
    else lore.push("\u00a78SHIFT + sag tik: secim menusu");

    var l = [];

    for (var j = 0; j < lore.length; j++) l.push(snbtYazi(lore[j]));

    var tetik = tetikNbt("cubukKullan", veri), at = tetikNbt("cubukAt", veri), m = ikonMorph("ikon_" + id + ".png");

    return '{id:"mappet:custom_item",Count:' + sinirla(adet, 1, 64) + 'b,Damage:0s,tag:{DoomYetenek:' + snbtYazi(id) +
        ",HideFlags:63,display:{Name:" + snbtYazi(ad) + ",Lore:[" + l.join(",") + "]}" +
        ",ScriptedItem:{DisplayMorph:" + m + ",InventoryMorph:" + m + ",UseInventoryMorph:1b" +
        ",InteractWithAir:" + tetik + ",InteractWithBlock:" + tetik + ",InteractWithEntity:" + tetik + ",Toss:" + at + "}}}";
}
```
