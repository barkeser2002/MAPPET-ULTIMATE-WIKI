# zihintasi.js — gucKullan() (satır 374)

[← zihintasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// kullan\u0131m sonucu: true = ba\u015far\u0131l\u0131
function gucKullan(c, p, idx)
{
    var st = p.getStates();
    var g = GUCLER[idx];
    var ayar = ayarOku(st);
    var now = simdi();

    if (!kullanabilirMi(p)) { mesaj(p, "Zihin Ta\u015f\u0131'n\u0131 kullanma yetkin yok."); return false; }

    // ikinci kullan\u0131m: telekinezi i\u00e7inde tutulan varsa FIRLAT
    if (g.id === "kaldir")
    {
        var holds = tutOku(p);

        for (var i = 0; i < holds.length; i++)
        {
            if (holds[i].m === "tasi") { firlat(c, p, holds[i]); return true; }
        }
    }

    if (g.id === "kalkan") return kalkanToggle(c, p, st, g);

    var bek = num(st, "zt_cd_" + g.id, 0) - now;

    if (bek > 0) { mesaj(p, g.ad + " \u015farj oluyor: " + Math.ceil(bek / 1000) + " sn"); return false; }

    var enerji = enerjiOku(st);

    if (enerji < g.maliyet) { mesaj(p, "Zihin enerjisi yetersiz! (" + Math.floor(enerji) + "/" + g.maliyet + ")"); return false; }

    var ok = false;

    if (g.id === "kontrol") ok = gKontrol(c, p, st, ayar);
    else if (g.id === "okuma") ok = gOkuma(c, p, st, ayar);
    else if (g.id === "isin") ok = gIsin(c, p, st, ayar);
    else if (g.id === "kaldir") ok = gTut(c, p, st, ayar, "tasi", 15);
    else if (g.id === "yanil") ok = gTut(c, p, st, ayar, "yanil", ayar.sure);
    else if (g.id === "ses") ok = gSes(c, p, st, ayar);

    if (ok)
    {
        enerjiYaz(st, enerji - g.maliyet);
        st.setNumber("zt_cd_" + g.id, now + g.bekle);
        istat(st, "zt_st_kullan", 1);
    }

    return ok;
}
```
