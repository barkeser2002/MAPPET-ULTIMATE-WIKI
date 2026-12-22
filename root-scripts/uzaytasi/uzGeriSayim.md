# uzaytasi.js — uzGeriSayim() (satır 2193)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function uzGeriSayim(c)
{
    try
    {
        var p0 = c.getSubject();

        if (p0 === null || p0 === undefined) return;

        var p = c.getServer().getPlayer(String(p0.getName()));

        if (p === null || p === undefined) return;

        var h = jOku(p, "uz_hedef", null);

        if (h === null) return;

        if (h.kalan > 0)
        {
            try { p.sendActionBar("§bNişan al... §f" + h.kalan); } catch (e1) {}

            h.kalan--;
            jYaz(p, "uz_hedef", h);
            c.scheduleScript("uzGeriSayim", 20);

            return;
        }

        ayarMetinYaz(p, "uz_hedef", "");

        var s = yetenekKullan(c, p, h.ab, h.arg === null ? undefined : h.arg);

        bildir(p, s.mesaj);
    }
    catch (err) { hataGoster(c, "gerisayim", err); }
}
```
