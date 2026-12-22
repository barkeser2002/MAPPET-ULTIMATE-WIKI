# amasyalimentalhistory.js — kes() (satır 987)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
function kes(c, op, neden)
{
    var st = PS(op);
    var ad = metin(st.getString("mh_hedef"));

    if (ad === "") return;

    var h = oyuncuBul(c, ad);
    var sure = simdi() - Number(st.getNumber("mh_bas"));

    var tamam = Number(st.getNumber("mh_tamam")) === 1;

    if (h !== null)
    {
        efektleriKaldir(h);
        PS(h).setString("mh_bagli_op", "");
        PS(h).setNumber("mh_bagli_bitis", 0);

        try { h.sendTitle("§aZihnin serbest"); h.sendSubtitle("§7Bağlantı koptu"); } catch (e1) {}

        if (AYAR.sarsinti && (tamam || Number(st.getNumber("mh_tarama")) > 25))
        {
            efektVer(h, "nausea", 140, 0);
            efektVer(h, "slowness", 100, 1);
            efektAl(h, "blindness");
            bilgi(h, "Başın ağrıyor... Zihnine biri girmiş gibi hissediyorsun.");
        }
        else efektAl(h, "blindness");
    }

    st.setString("mh_hedef", "");
    st.setNumber("mh_tarama", 0);
    st.setNumber("mh_tamam", 0);
    st.setNumber("mh_oyna", 0);
    st.setNumber("mh_sin", 0);

    denetimEkle(c, op.getName(), ad, (tamam ? "Tarama tamamlandı" : "Tarama yarıda kesildi") + " (" + sureYaz(sure) + ")" + (neden !== "" ? " - " + neden : ""));

    if (neden !== "") bilgi(op, neden);
}
```
