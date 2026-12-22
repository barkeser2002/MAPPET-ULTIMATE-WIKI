# TasimaByPolat.js — anchorTemizle() (satır 276)

[← TasimaByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
/* Anchor limbindeki SON body part'ı (en son eklenen) kaldırır. */
function anchorTemizle(c) {
    var player = oyuncuyuBul(c);

    if (player == null || !player.isPlayer()) {
        return;
    }

    var benimMorph = player.getMorph();

    if (benimMorph == null) {
        return;
    }

    var kok = mappet.createCompound("" + benimMorph.toNBT().toString());

    if (kok == null || !kok.has("BodyParts")) {
        return;
    }

    var parcalar = kok.getList("BodyParts");

    // Sondan başa doğru ilk anchor parçasını bul
    var silinecek = -1;

    for (var i = parcalar.size() - 1; i >= 0; i--) {
        if (parcalar.getCompound(i).getString("Limb") == ANCHOR_LIMB) {
            silinecek = i;
            break;
        }
    }

    if (silinecek == -1) {
        return;
    }

    var kalan = [];

    for (var j = 0; j < parcalar.size(); j++) {
        if (j != silinecek) {
            kalan.push("" + parcalar.getCompound(j).stringify());
        }
    }

    kok.setList("BodyParts", listeOlustur(kalan));
    player.setMorph(mappet.createMorph(kok));
}
```
