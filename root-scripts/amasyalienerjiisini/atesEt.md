# amasyalienerjiisini.js — atesEt() (satır 361)

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

```javascript
function atesEt(c, p)
{
    var st = p.getStates();

    if (!kullanabilirMi(p)) { mesaj(p, "Bu g\u00fcc\u00fc kullanamazs\u0131n."); return false; }

    var now = simdi();

    if (now < num(st, "eb_cd", 0)) { mesaj(p, "I\u015f\u0131n \u015farj oluyor: " + Math.ceil((num(st, "eb_cd", 0) - now) / 1000) + " sn"); return false; }

    var ayar = ayarOku(st);
    var mk = isaretOku(st);
    var hedefler = [], i;

    if (mk.length === 0)
    {
        var h = hedefBak(p, ayar.rng);

        if (!h.ok) { mesaj(p, h.err); return false; }

        hedefler.push(h);
    }
    else
    {
        hedefler = mk;
    }

    var enerji = enerjiOku(st);
    var adet = Math.min(hedefler.length, Math.floor(enerji / AYAR.isinMaliyet));

    if (adet <= 0) { mesaj(p, "Enerji yetersiz! (" + Math.floor(enerji) + "/" + AYAR.isinMaliyet + ")"); return false; }

    var w = p.getWorld();
    var tt = Number(w.getTotalTime());
    var liste2 = isinlariOku(p);

    for (i = 0; i < adet; i++)
    {
        liste2.push({ i: i, t: tt + i * AYAR.isinGecikmeTick, x: hedefler[i].x, y: hedefler[i].y, z: hedefler[i].z, e: hedefler[i].e || "", d: 0 });
    }

    isinlariYaz(p, liste2);
    enerjiYaz(st, enerji - adet * AYAR.isinMaliyet);
    st.setNumber("eb_cd", now + AYAR.atesBeklemeMs);
    istat(st, "eb_st_beams", adet);

    if (mk.length > 0 && !ayar.keep) isaretYaz(st, mk.slice(adet));

    var pos = p.getPosition();

    ses(w, "minecraft:entity.guardian.attack", pos.x, pos.y, pos.z, 1.0, 1.4);

    if (adet < hedefler.length) mesaj(p, "Enerji yetti\u011fi kadar: " + adet + "/" + hedefler.length + " hedefe ate\u015flendi.");

    loopBaslat(c, p);

    return true;
}
```
