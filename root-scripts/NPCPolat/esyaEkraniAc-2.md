# NPCPolat.js — esyaEkraniAc() (satır 2369)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](esyaEkraniAc.md)

```javascript
        // Daha önce kaydedilmiş parça varsa slotta göster
        var kayitli = kit[SLOTLAR[i].id];

        if (kayitli.length > 0)
        {
            var onceki = esyaOlustur(kayitli);

            if (onceki !== null) slot.stack(onceki);
        }
    }

    // Yeşil / kırmızı durum satırı
    var durum = ui.label("").id("durum");
    durum.rxy(0.5, 0.5).ry(0.5, 20).wh(260, 16).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);

    var aktar = ui.button("Aktar!").id("aktar");
    aktar.rxy(0.5, 0.5).ry(0.5, 44).wh(240, 20).anchor(0.5, 0.5);

    var temizle = ui.button("Hepsini Temizle").id("temizle");
    temizle.rxy(0.5, 0.5).ry(0.5, 68).wh(240, 20).anchor(0.5, 0.5);

    var geri = ui.button("Geri").id("geri");
    geri.rxy(0.5, 0.5).ry(0.5, 92).wh(240, 20).anchor(0.5, 0.5);

    player.openUI(ui, true);
}
```
