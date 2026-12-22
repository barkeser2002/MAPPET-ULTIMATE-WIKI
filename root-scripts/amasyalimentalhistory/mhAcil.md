# amasyalimentalhistory.js — mhAcil() (satır 1186)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
function mhAcil(c)
{
    try
    {
        var ps = oyuncular(c);
        var n = 0;

        for (var i = 0; i < ps.length; i++)
        {
            if (bagliMi(ps[i])) { kes(c, ps[i], "Yönetici bağlantıyı sonlandırdı."); n++; }

            if (metin(PS(ps[i]).getString("mh_bagli_op")) !== "")
            {
                PS(ps[i]).setString("mh_bagli_op", "");
                PS(ps[i]).setNumber("mh_bagli_bitis", 0);
                efektleriKaldir(ps[i]);
                n++;
            }
        }

        c.getSubject().send("§a[Hafıza] " + n + " bağlantı sonlandırıldı / temizlendi.");
    }
    catch (err) { hataGoster(c, "acil", err); }
}
```
