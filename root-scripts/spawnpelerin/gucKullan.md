# spawnpelerin.js — gucKullan() (satır 421)

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

```javascript
function gucKullan(c, p)
{
    var st = p.getStates();

    if (!kullanabilirMi(p)) { mesaj(p, "Bu g\u00fcc\u00fc kullanma yetkin yok."); return false; }
    if (!kostumAcik(st) && !kostumCagir(c, p)) return false;

    var ayar = ayarOku(st);
    var f = ayar.form;
    var bek = num(st, "lt_cd_" + f, 0) - simdi();

    if (bek > 0) { mesaj(p, FORM[f].ad + " \u015farj oluyor: " + Math.ceil(bek / 1000) + " sn"); return false; }

    var e = enerjiOku(st);

    if (e < AYAR.maliyet[f]) { mesaj(p, "Nekroplazma yetersiz! (" + Math.floor(e) + "/" + AYAR.maliyet[f] + ")"); return false; }

    var ok = false;

    if (f === 0) ok = zincirAt(c, p, ayar);
    else if (f === 1) ok = dikenAt(c, p, ayar);
    else if (f === 2) ok = kanatCirp(c, p, ayar, st);
    else ok = silahAt(c, p, ayar);

    if (ok)
    {
        enerjiYaz(st, e - AYAR.maliyet[f]);
        st.setNumber("lt_cd_" + f, simdi() + AYAR.bekle[f]);
        istat(st, "lt_st_" + f, 1);
        loopBaslat(c, p);
    }

    return ok;
}
```
