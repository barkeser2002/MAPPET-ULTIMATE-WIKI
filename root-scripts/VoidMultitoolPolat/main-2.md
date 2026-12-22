# VoidMultitoolPolat.js — main() (satır 298)

[← VoidMultitoolPolat.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](main.md) · [sonraki](main-3.md)

```javascript
    if (BASLANGIC_BLOK)
    {
        blokKoy(world, BLOK_ID, BLOK_META, bx, by, bz);

        // Blok oyuncunun bulundugu hucreye kondu: kamera blogun icinde kalip ekran SIYAH olmasin diye
        // oyuncuyu blogun USTUNE al (ayni bakis yonuyle)
        isinlan(c, player, bx + 0.5, by + 1, bz + 0.5, pitch, yaw, yawHead);

        // Tile entity (morph) konmadiysa komutla dene
        try
        {
            if (!world.hasTileEntity(bx, by, bz))
            {
                c.executeCommand("/setblock " + bx + " " + by + " " + bz + " " + BLOK_ID + " 0 replace " + BLOK_TILE_NBT);
            }
        }
        catch (errT) { hataYaz("main (setblock komutu)", errT); }

        if (!blokVarMi(world, bx, by, bz))
        {
            player.send("§cModel blok konamadı! Konsoldaki hatayı kontrol et.");

            return;
        }
    }

    states.setNumber(K_AKTIF, 1);
    states.add(K_LOOP, 1);
    if (BASLANGIC_BLOK)
    {
        states.setNumber(K_KIRIK, 0);
        states.setNumber(K_X, bx);
        states.setNumber(K_Y, by);
        states.setNumber(K_Z, bz);
    }
    else
    {
        // Baslangic blogu yok: ILK konulan model blogu direkt tetikler (once kirma gerekmez)
        states.setNumber(K_KIRIK, 1);
        states.setNumber(K_X, 0);
        states.setNumber(K_Y, -1000);
        states.setNumber(K_Z, 0);
    }
    states.setNumber(K_PITCH, pitch);
    states.setNumber(K_YAW, yaw);
    states.setNumber(K_YAWHEAD, yawHead);

    var kimlik = states.getNumber(K_LOOP);
    var ad = String(player.getName());
    var tarama = { cache: {}, adet: 0 };
```
