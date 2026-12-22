# NPCPolat.js — botTick() (satır 3097)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](botTick-2.md) · [sonraki](botTick-4.md)

```javascript
    c.setValue("px", pos.x);
    c.setValue("pz", pos.z);
    c.setValue("hx", hx);
    c.setValue("hz", hz);

    // ---- TAKİP ve KORUMA: yeni hedef bul ----
    if (mod === "takip" || mod === "koruma")
    {
        var yeni = null;

        // Sana vuran
        if (hp < lastHp)
        {
            yeni = enYakinSaldirgan(c, player, pos, bots);
        }

        // Sadece KORUMA: senin vurduğun (bu, vuran kişiden öncelikli)
        if (mod === "koruma")
        {
            var vurulan = benimVurdugum(c, player, pos, bots);

            if (vurulan !== null) yeni = vurulan;
        }

        if (yeni !== null)
        {
            var yeniId = String(yeni.getUniqueId());

            if (String(states.getString(KEY_HEDEF)) !== yeniId)
            {
                player.send("§6Botlar hedef aldı: §f" + yeni.getName());
            }

            hedef = yeni;
            sayac = 0;
            states.setString(KEY_HEDEF, yeniId);
        }
    }

    states.setNumber(KEY_LASTHP, hp);

    // Hedefi bırakma kuralları (takip/koruma): çok uzaklaştı ya da süre doldu
    if (hedef !== null && mod !== "saldir")
    {
        sayac++;

        if (sayac > HEDEF_SURE || mesafe(hedef.getPosition(), pos) > 30)
        {
            hedef = null;
            sayac = 0;
            states.setString(KEY_HEDEF, "");
        }
    }

    c.setValue("hsayac", sayac);

    // Saldır modunda hedef gittiyse takibe dön
    if (mod === "saldir" && hedef === null)
    {
        mod = "takip";
        states.setString(KEY_MODE, "takip");
        states.setString(KEY_HEDEF, "");
        player.send("§eHedef kalmadı, botlar arkandan seni takip ediyor.");
    }
```
