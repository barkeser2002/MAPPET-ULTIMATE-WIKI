# Titanpoweramasyali.js — main() (satır 221)

[← Titanpoweramasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!yetkiKontrol(c, p)) return;

    toggleTo(c, p, !isOn(S(c)));
}
```
