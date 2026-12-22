# amasyalimentalhistory.js — mhKonumDongusu() (satır 542)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
// Konum örnekleme döngüsü (oyuncu çevrimdışı olunca durur, girişte yeniden başlar)
function mhKonumDongusu(c)
{
    try
    {
        var p0 = c.getSubject();

        if (p0 === null || p0 === undefined) return;

        var p = c.getServer().getPlayer(String(p0.getName()));

        if (p === null || p === undefined) return;

        var st = PS(p);
        var k = konumAl(p);
        var dx = k.x - Number(st.getNumber("mh_son_x"));
        var dz = k.z - Number(st.getNumber("mh_son_z"));
        var uzak = Math.sqrt(dx * dx + dz * dz);
        var dimDegisti = Number(st.getNumber("mh_son_d")) !== k.d;

        if (uzak >= AYAR.mekanMesafe || dimDegisti)
        {
            olayEkle(c, String(p.getName()), "mekan", (dimDegisti ? dimAdi(k.d) + " boyutuna geçti: " : "Şuraya gitti: ") + bolgeAdi(c, k.x, k.z, k.d) + ".", k);
            st.setNumber("mh_son_x", k.x);
            st.setNumber("mh_son_z", k.z);
            st.setNumber("mh_son_d", k.d);
        }

        c.scheduleScript("mhKonumDongusu", AYAR.konumAralikSn * 20);
    }
    catch (err) { hataGoster(c, "konum", err); }
}
```
