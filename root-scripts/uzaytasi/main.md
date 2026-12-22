# uzaytasi.js — main() (satır 2406)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//   GİRİŞ NOKTALARI
// =====================================================================
function main(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        if (!yetkiliMi(p))
        {
            bildir(p, "Uzay Taşı'nı sadece " + AYAR.yetkililer.join(", ") + " kullanabilir.");

            return;
        }

        arayuzAc(c);
    }
    catch (err) { hataGoster(c, "main", err); }
}
```
