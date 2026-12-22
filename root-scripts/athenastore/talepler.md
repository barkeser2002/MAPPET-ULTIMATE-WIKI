# athenastore.js — talepler() (satır 984)

[← athenastore.js](index.md) · [← Master](../../wiki.md)

```javascript
// Satıcının gelen talepleri görmesi
function talepler(c)
{
    try
    {
        var p = c.getSubject();

        if (!saticiMi(p))
        {
            p.send(S + "c[Athena Store] " + S + "fBu komutu kullanma yetkin yok.");

            return;
        }

        var kayit = jsonOku(sunucuState(c), K_TALEP, []);

        if (kayit.length === 0)
        {
            p.send(S + "6[Athena Store] " + S + "7Bekleyen talep yok.");

            return;
        }

        p.send(S + "6" + S + "l[ATHENA STORE] " + S + "7Gelen talepler (" + kayit.length + ")");

        for (var i = Math.max(0, kayit.length - 15); i < kayit.length; i++)
        {
            p.send(S + "8 • " + S + "e" + kayit[i].o + S + "f - " + S + "b" + kayit[i].u + S + "8 (" + zamanOnce(kayit[i].t) + ")");
        }
    }
    catch (err)
    {
        hataBildir(c, "talepler", err);
    }
}
```
