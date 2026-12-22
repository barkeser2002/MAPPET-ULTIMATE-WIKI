# uzaytasi.js — handlerIc() (satır 2077)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function handlerIc(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx === null || ctx === undefined || ctx.isClosed()) return;
    if (!yetkiliMi(p)) return;

    var son = String(ctx.getLast());
    var data = ctx.getData();
    var ks = [];

    try { ks = Java.from(data.keys()); } catch (err0) { ks = []; }

    for (var i = 0; i < ks.length; i++)
    {
        var k = String(ks[i]);

        if (k.indexOf("f_") === 0) ayarMetinYaz(p, "uzd_" + k, String(data.getString(k)).substring(0, 200));
        else if (k.indexOf("q_") === 0) ayarMetinYaz(p, "uzs_" + k, String(data.getString(k)));
    }

    if (son.indexOf("f_") === 0 || son.indexOf("l_") === 0 || son.indexOf("t_") === 0) return;

    if (son === "kapat") { p.closeUI(); return; }

    if (son.indexOf("nav_") === 0)
    {
        ayarMetinYaz(p, "uz_tab", son.substring(4));
        ayarMetinYaz(p, "uz_sub", "");
    }
    else if (son.indexOf("sub_") === 0)
    {
        ayarMetinYaz(p, "uz_sub", son.substring(4));
    }
    else if (son === "q_pb")
    {
        var etiketi = String(data.getString("q_pb"));
        var liste2 = portalBListesi(p);

        for (var j = 0; j < liste2.length; j++) if (liste2[j].label === etiketi) ayarMetinYaz(p, "uz_p_b", liste2[j].key);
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

        ayarMetinYaz(p, "uz_msg", sonuc);
    }
    else
    {
        return;
    }

    arayuzAc(c);
}
```
