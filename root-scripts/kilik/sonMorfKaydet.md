# kilik.js — sonMorfKaydet() (satır 139)

[← kilik.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  OYUNCU BASINA DONGU
// ---------------------------------------------------
// Sunucu state'ine: son_<isim> = en son morf, son_liste = bu scripte kayit olan isimler (JSON)
function sonMorfKaydet(c, isim, metin)
{
    try
    {
        var sv = c.getServer().getStates();

        sv.setString("son_" + isim, metin);

        var liste = [];
        var ham = String(sv.getString("son_liste"));

        if (ham !== "" && ham !== "null" && ham !== "undefined") liste = JSON.parse(ham);

        if (liste.indexOf(isim) < 0)
        {
            liste.push(isim);
            sv.setString("son_liste", JSON.stringify(liste));
        }
    }
    catch (e) {}
}
```
