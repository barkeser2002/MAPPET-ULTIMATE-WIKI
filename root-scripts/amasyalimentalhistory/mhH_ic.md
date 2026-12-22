# amasyalimentalhistory.js — mhH_ic() (satır 2067)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
function mhH_ic(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx === null || ctx === undefined) return;

    var st = PS(p);

    if (ctx.isClosed())
    {
        // Otomatik oynatma paneli yeniden kurarken gelen "kapandı" sinyalini yok say
        if (simdi() - Number(st.getNumber("mh_ac_t")) > 700) st.setNumber("mh_oyna", 0);

        return;
    }

    var son = String(ctx.getLast());
    var data = ctx.getData();
    var ks = [];

    try { ks = Java.from(data.keys()); } catch (err) { ks = []; }

    for (var i = 0; i < ks.length; i++)
    {
        var k = String(ks[i]);

        if (k.indexOf("f_") === 0) st.setString("mhd_" + k, String(data.getString(k)).substring(0, 400));
        else if (k.indexOf("q_") === 0) st.setString("mhs_" + k, String(data.getString(k)));
    }

    if (son.indexOf("f_") === 0 || son.indexOf("l_") === 0 || son.indexOf("t_") === 0) return;

    if (son === "kapat")
    {
        st.setNumber("mh_oyna", 0);
        p.closeUI();

        return;
    }

    if (son.indexOf("nav_") === 0)
    {
        st.setString("mh_tab", son.substring(4));
        st.setString("mh_sub", "");
    }
    else if (son.indexOf("sub_") === 0)
    {
        st.setString("mh_sub", son.substring(4));
    }
    else if (son.indexOf("q_") === 0)
    {
        // seçim kaydedildi; yeniden çiz
    }
    else if (son.indexOf("a_") === 0)
    {
        var sonuc = "";

        try { sonuc = aksiyon(c, p, son, data); }
        catch (err2) { sonuc = "§cİşlem hatası: " + kisalt(String(err2 && err2.message ? err2.message : err2), 70); }

        if (sonuc === "KAPAT") return;

        st.setString("mh_msg", sonuc);
    }
    else
    {
        return;
    }

    arayuzAc(c);
}
```
