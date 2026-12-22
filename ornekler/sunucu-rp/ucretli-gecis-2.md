# Örnek: Ücretli geçiş

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](ucretli-gecis.md) · [sonraki](ucretli-gecis-3.md)

## Kod (devam)

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var x = Number(c.getValue("x")), y = Number(c.getValue("y")), z = Number(c.getValue("z"));
    var anahtar = "gise." + x + "," + y + "," + z, st = p.getStates();

    if (Number(mappet.get(anahtar) || 0) > Date.now()) { p.sendActionBar("§aGeçiş zaten açık."); return; }

    var muaf = MUAF.indexOf(String(st.getString("rp_meslek"))) >= 0;

    if (!muaf && st.getNumber(PARA) < UCRET) { p.send("§cGeçiş ücreti " + UCRET + " TL."); return; }
    if (!muaf) st.setNumber(PARA, st.getNumber(PARA) - UCRET);

    p.sendActionBar(muaf ? "§aGörevli geçişi" : "§a-" + UCRET + " TL §7iyi yolculuklar");

    var bitis = Date.now() + ACIK_TICK * 50;

    mappet.set(anahtar, bitis);
    bariyer(c.getWorld(), x, y, z, "minecraft:air");

    c.scheduleScript(ACIK_TICK, function (e)
    {
        // Arada biri daha ödediyse (sunucu yavaşladıysa olur) bariyeri onun çağrısı kapatır
        if (Number(mappet.get(anahtar)) === bitis) bariyer(e.getWorld(), x, y, z, BLOK);
    });
}

function bariyer(w, x, y, z, blok)
{
    w.fill(mappet.createBlockState(blok, 0), x + BAS[0], y + BAS[1], z + BAS[2], x + SON[0], y + SON[1], z + SON[2]);
    w.playSound("minecraft:block.piston.extend", x, y, z, 0.6, 1);
}
```

## Ayarlar

- `UCRET`: geçiş ücreti.
- `ACIK_TICK`: bariyerin açık kaldığı süre, 20 tick bir saniyedir.
- `BAS`, `SON`: `[x, y, z]` kaymaları. `[1, 0, 2]`, tetikleyici bloktan x yönünde 1, z yönünde 2 blok demektir.
- `BLOK`: bariyer bloğu.
- `MUAF`: ücretsiz geçen meslekler (`rp_meslek`).
