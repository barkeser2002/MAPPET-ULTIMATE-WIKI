# uzaytasi.js — hizliYetenek() (satır 2427)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---- hızlı tuşlar ----
function hizliYetenek(c, ab)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        var s = yetenekKullan(c, p, ab);

        bildir(p, s.mesaj);
    }
    catch (err) { hataGoster(c, "hizli_" + ab, err); }
}
```
