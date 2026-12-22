# spawn.js — ode() (satır 320)

[← spawn.js](index.md) · [← Master](../../wiki.md)

```javascript
// maliyet \u00f6de: enerji + (lore modunda) rezerv
function ode(p, st, ad, maliyet, ayar)
{
    var e = enerjiOku(st);

    if (e < maliyet) { mesaj(p, "Nekroplazma yetersiz! (" + Math.floor(e) + "/" + maliyet + ")"); return false; }

    if (ayar.lore)
    {
        var r = rezervOku(st);

        if (r < maliyet * 10) { mesaj(p, "NEKROPLAZMA REZERV\u0130 T\u00dcKEND\u0130! (" + binlik(r) + ")"); return false; }

        st.setNumber("hs_res", r - maliyet * 10);
    }

    var bek = num(st, "hs_cd_" + ad, 0) - simdi();

    if (bek > 0) { mesaj(p, "\u015earj oluyor: " + Math.ceil(bek / 1000) + " sn"); return false; }

    enerjiYaz(st, e - maliyet);
    st.setNumber("hs_cd_" + ad, simdi() + AYAR.bekle[ad]);
    istat(st, "hs_st_" + ad, 1);

    return true;
}
```
