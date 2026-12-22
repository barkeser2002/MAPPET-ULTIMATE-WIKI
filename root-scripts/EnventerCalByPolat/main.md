# EnventerCalByPolat.js — main() (satır 65)

[← EnventerCalByPolat.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](main-2.md)

```javascript
// --- Script çalıştırıldığında ---
function main(c)
{
    var hirsiz = c.getSubject();

    if (!hirsiz || !hirsiz.isPlayer())
    {
        return;
    }

    var hedef = null;

    try
    {
        var ray = hirsiz.rayTrace(MAKS_MESAFE);

        if (ray && ray.isEntity())
        {
            var e = ray.getEntity();

            if (e && e.isPlayer() && !e.isSame(hirsiz))
            {
                hedef = e;
            }
        }
    }
    catch (err)
    {
        mappet.getLogger().error("envanter_cal main (rayTrace) hata: " + err);
    }

    if (!hedef)
    {
        hirsiz.send("§c[Envanter] " + MAKS_MESAFE + " blok içinde baktığın bir oyuncu yok.");
        return;
    }

    var envanter = hedef.getInventory();
    var ui = mappet.createUI(c, "handler").background();

    var baslik = ui.label(hedef.getName() + " - Envanter");
    baslik.rx(0.5, IZGARA_X).ry(0.5, IZGARA_Y - 25).wh(9 * SLOT_ARALIK, 20);
    baslik.labelAnchor(0.5, 0.5);

    // Seçili slotu vurgulamak için arka plan katmanı (en altta)
    var vurgu = ui.graphics().id("vurgu");
    vurgu.rx(0.5, IZGARA_X).ry(0.5, IZGARA_Y).wh(9 * SLOT_ARALIK, 160);

    var n = envanter.size();

    // Önce item ikonları (altta), sonra tıklama alanları (üstte)
    for (var i = 0; i < n; i++)
    {
        var st = envanter.getStack(i);

        if (!st || st.isEmpty())
        {
            continue;
        }

        var k = slotKonum(i);
        var ikon = ui.item(st).id("i" + i);

        ikon.rx(0.5, k.x).ry(0.5, k.y).wh(SLOT_BOYUT, SLOT_BOYUT);
        ikon.enabled(false); // ikona tıklanınca eşya seçici açılmasın
    }
```
