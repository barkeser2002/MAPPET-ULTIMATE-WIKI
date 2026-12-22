# athenarpmerkezi2.js — who() (satır 2291)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- giris noktalari
function who(c)
{
    var p = null;

    try { p = c.getPlayer(); } catch (e) {}

    if (!p)
    {
        try { p = c.getSubject(); } catch (e2) {}
    }

    return p;
}
```
