# eldrixkorku.js — main_ic() (satır 3818)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
function main_ic(c)
{
    var p = c.getSubject();

    if (p === null || p === undefined || !p.isPlayer()) return;

    if (!yetkili(p))
    {
        p.send(S + "c[Korku] " + S + "fBu panele erişim yetkin yok.");

        return;
    }

    panelAc(c);
}
```
