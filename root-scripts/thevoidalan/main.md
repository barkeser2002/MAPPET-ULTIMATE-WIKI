# thevoidalan.js — main() (satır 124)

[← thevoidalan.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------- ANA FONKSİYON ----------
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var st = p.getStates();

    // Aktifse: bitir
    if (st.getNumber("ri_aktif") == 1)
    {
        var isimler = String(st.getString("ri_hedefler")).split(",");

        for (var i = 0; i < isimler.length; i++)
        {
            if (!isimler[i]) continue;

            var h = c.getServer().getPlayer(isimler[i]);

            if (h) eskiyeDondur(c, h);
        }

        // Kullananın karanlığını da kaldır
        karanlikAl(c, p);

        st.setNumber("ri_aktif", 0);
        st.setString("ri_hedefler", "");
        return;
    }

    // Değilse: başlat
    var hedefler = bolgedekiler(c, p);
    var kayit = [];

    for (var j = 0; j < hedefler.length; j++)
    {
        voidYap(c, hedefler[j]);
        kayit.push(hedefler[j].getName());
    }

    // Kullanan kişiye de mesaj, ses ve Blindness
    duyur(c, p);

    if (KULLANANA_DA_VER) karanlikVer(c, p);

    st.setNumber("ri_aktif", 1);
    st.setString("ri_hedefler", kayit.join(","));
}
```
