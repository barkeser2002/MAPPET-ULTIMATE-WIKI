# TasimaByPolat.js — baslat() (satır 72)

[← TasimaByPolat.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](baslat.md)

```javascript
        for (var i = 0; i < parcalar.size(); i++) {
            parcaMetinleri.push("" + parcalar.getCompound(i).stringify());
        }
    }

    if (hedefNbt != null) {
        var yeni = mappet.createCompound(YENI_PARCA_NBT);
        yeni.setCompound("Morph", hedefNbt);
        parcaMetinleri.push("" + yeni.stringify());
    }

    if (parcaMetinleri.length > 0) {
        kok.setList("BodyParts", listeOlustur(parcaMetinleri));
    }

    // 6) Durumu kaydet
    var hedefAd = "" + hedef.getName();

    states.setNumber(STATE_AKTIF, 1);
    states.setString(STATE_HEDEF, hedefAd);
    states.setString(STATE_ESKI_MORPH, eskiMorph);

    // 7) Morphu uygula, hedefi spectator yap, teleport döngüsünü başlat
    player.setMorph(mappet.createMorph(kok));

    c.executeCommand("gamemode " + BASLAT_GM + " " + hedefAd);

    // Teleport döngüsü: hemen bir kez ışınla, sonra her TP_ARALIK tickte tekrarla
    var donguId = Math.floor(Math.random() * 1000000) + 1;
    states.setNumber(STATE_DONGU, donguId);

    c.executeCommand(tpKomutu(hedefAd, player.getName()));
    tpDongusu(c, player, hedefAd, donguId);

}
```
