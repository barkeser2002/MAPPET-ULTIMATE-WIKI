# zamankontrol.js — geriSarBaslat() (satır 990)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
// o: { mod, miktar, hiz (GERI_HIZLAR değeri), hp (bool), efekt (bool), hedef: 0 herkes | 1 sadece ben }
// Başlatılan iş sayısını döndürür.
function geriSarBaslat(c, sahip, o)
{
    var D = depo();
    var dunya = sahip.getWorld();
    var pos = sahip.getPosition();
    var aday = o.hedef === 1 ? [sahip] : etraftakiler(c, dunya, pos, yaricapOku(sahip), String(sahip.getName()), kendimiEtkile(sahip), true);
    var DA = Java.type("double[]");
    var sayac = 0;

    ctlSet("geri_sahip", String(sahip.getName()));

    for (var i = 0; i < aday.length; i++)
    {
        var e = aday[i];

        if (!e.isPlayer() && !e.isNpc()) continue;

        var uuid = String(e.getUniqueId());
        var meta = D.get("h").get(uuid);
        var arr = D.get("d").get(uuid);

        if (meta === null || meta === undefined || arr === null || arr === undefined) continue;
        if (D.get("geri").containsKey(uuid)) continue;

        var yas = hedefYasHesapla(meta, arr, e, o.mod, o.miktar);

        if (yas < 1) continue;

        var job = new DA(8);

        job[0] = 0;                        // şu ana kadar geri sarılan kare
        job[1] = yas;                      // hedef kare yaşı
        job[2] = 0;                        // birikim
        job[3] = o.hiz;                    // hız çarpanı
        job[4] = o.hp ? 1 : 0;
        job[5] = o.efekt ? 1 : 0;
        job[6] = 0;                        // son uygulanan kare yaşı (morph karşılaştırması için)

        D.get("geri").put(uuid, job);
        sayac++;
    }

    if (sayac > 0)
    {
        sureliSesCal(c, dunya, "minecraft:block.beacon.deactivate", pos.x, pos.y, pos.z, 1.0, 0.6);
        baslikGoster(c, sahip, dunya, pos, yaricapOku(sahip), "m_geri");
        motorBaslat(c);
    }

    return sayac;
}
```
