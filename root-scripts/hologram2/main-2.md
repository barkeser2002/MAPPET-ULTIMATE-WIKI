# hologram2.js — main() (satır 24)

[← hologram2.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](main.md)

```javascript
        durumlar.setString("hologram_onceki_mod", oncekiModKaydet);
        durumlar.setNumber("hologram_gm3_acik", 1);

        // Acmadan ONCEKI gercek morph'u kaydet (kapaninca tam olarak buna donulecek)
        var mevcutMorph = oyuncu.getMorph();

        if (mevcutMorph)
        {
            durumlar.setString("hologram_eski_morph_nbt", mappet.toNBT(mevcutMorph).stringify());
            durumlar.setNumber("hologram_eski_morph_var", 1);
        }
        else
        {
            durumlar.setNumber("hologram_eski_morph_var", 0);
        }

        var morph = hazirlaMorph(oyuncu);

        c.executeCommand('/gamemode spectator ' + isim);

        oyuncu.send("§bHologram modu açıldı! Duvarlardan geçebilirsin, hologramın her tick seni takip edecek.");

        hologramDongusu(c, oyuncu, morph);
    }
}
```
