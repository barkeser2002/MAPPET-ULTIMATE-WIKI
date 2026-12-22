# simbiyotkubbe.js — kubbeToggle() (satır 1232)

[← simbiyotkubbe.js](index.md) · [← Master](../../wiki.md)

```javascript
// GUI'siz tek tu\u015f: kapal\u0131ysa a\u00e7ar, a\u00e7\u0131ksa kapat\u0131r
function kubbeToggle(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        if (aktifMi(ST(c))) kubbeKapat(c, p);
        else kubbeAc(c, p);
    }
    catch (err) { hataGoster(c, "toggle", err); }
}
```
