# zamankontrol.js — handlerIc() (satır 1896)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
function handlerIc(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (ctx === null || ctx === undefined || ctx.isClosed()) return;

    var son = String(ctx.getLast());
    var data = ctx.getData();

    // ---- şifre ekranı ----
    if (son === "sifre_giris")
    {
        var girilen = data.has("sifre_kutu") ? String(data.getString("sifre_kutu")) : "";

        if (sifreDogruMu(girilen))
        {
            yetkiVer(c, p);
            bildir(p, "Şifre doğru. Artık her seferinde şifre sorulmayacak.");

            if (ayarSayi(p, "zs_oto", 1) === 1 && !kayitAktifMi()) kayitBaslat(c, p);

            arayuzAc(c);
        }
        else
        {
            ctx.get("sifre_hata").label("Yanlış şifre!");
        }

        return;
    }

    if (!yetkiliMi(c, p)) return;

    // yazı kutularını sakla (panel yeniden kurulunca kaybolmasın)
    var ks = [];

    try { ks = Java.from(data.keys()); } catch (err0) { ks = []; }

    for (var i = 0; i < ks.length; i++)
    {
        var k = String(ks[i]);

        if (k.indexOf("f_") === 0) ayarMetinYaz(p, "zsd_" + k, String(data.getString(k)).substring(0, 300));
    }

    if (son.indexOf("f_") === 0 || son.indexOf("t_") === 0) return;

    if (son === "kapat") { p.closeUI(); return; }

    if (son.indexOf("a_") !== 0) return;

    var sonuc = "";

    try { sonuc = aksiyon(c, p, son, data); }
    catch (err2) { sonuc = "§cİşlem hatası: " + kisalt(String(err2 && err2.message ? err2.message : err2), 70); }

    if (sonuc === "KAPAT") return;

    ayarMetinYaz(p, "zs_msg", sonuc);

    arayuzAc(c);
}
```
