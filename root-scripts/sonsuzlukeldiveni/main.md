# sonsuzlukeldiveni.js — main() (satır 1633)

[← sonsuzlukeldiveni.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        var nav = { tab: "eld", conf: 0 };

        saveNav(p, nav);
        show(c, p, nav);
    }
    catch (err) { hataGoster(c, "main", err); }
}
```
