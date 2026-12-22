# amasyalimentalhistory.js — mhGiris() (satır 437)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  KAYIT TETİKLEYİCİLERİ
// ---------------------------------------------------------------------
function mhGiris(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        var ad = String(p.getName());
        var m = metaOku(c, ad);

        if (m.ilk === 0)
        {
            m.ilk = simdi();
            metaYaz(c, ad, m);
            olayEkle(c, ad, "dogum", "Hikâyesi burada başladı: sunucuya ilk kez adım attı.", konumAl(p));
        }

        olayEkle(c, ad, "giris", "Sunucuya katıldı.", konumAl(p));
        PS(p).setNumber("mh_oturum", simdi());
        PS(p).setNumber("mh_son_x", Number(p.getPosition().x));
        PS(p).setNumber("mh_son_z", Number(p.getPosition().z));
        PS(p).setNumber("mh_son_d", Number(p.getDimension()));

        // Girişte yarım kalmış bağlantılar temizlenir
        PS(p).setString("mh_bagli_op", "");

        if (metin(PS(p).getString("mh_hedef")) !== "") kes(c, p, "");

        c.scheduleScript("mhKonumDongusu", AYAR.konumAralikSn * 20);
    }
    catch (err) { hataGoster(c, "giris", err); }
}
```
