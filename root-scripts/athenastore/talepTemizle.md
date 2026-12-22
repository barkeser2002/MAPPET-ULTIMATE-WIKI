# athenastore.js — talepTemizle() (satır 1019)

[← athenastore.js](index.md) · [← Master](../../wiki.md)

```javascript
function talepTemizle(c)
{
    try
    {
        var p = c.getSubject();

        if (!saticiMi(p))
        {
            p.send(S + "c[Athena Store] " + S + "fBu komutu kullanma yetkin yok.");

            return;
        }

        jsonYaz(sunucuState(c), K_TALEP, []);
        p.send(S + "6[Athena Store] " + S + "aTalep listesi temizlendi.");
    }
    catch (err)
    {
        hataBildir(c, "talepTemizle", err);
    }
}
```
