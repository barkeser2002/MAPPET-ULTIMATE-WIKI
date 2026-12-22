# kaosparcalama.js — birak() (satır 507)

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

```javascript
function birak(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        var n = toparlaHepsi(p, simdi());

        mesaj(p, n > 0 ? n + " ki\u015finin par\u00e7alar\u0131 toparlan\u0131yor..." : "B\u0131rak\u0131lacak kimse yok.");
    }
    catch (err) { hataGoster(c, "birak", err); }
}
```
