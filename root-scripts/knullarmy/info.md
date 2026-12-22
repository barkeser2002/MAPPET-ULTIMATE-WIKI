# knullarmy.js — info() (satır 277)

[← knullarmy.js](index.md) · [← Master](../../wiki.md)

```javascript
function info(c, s)
{
    var n = s.getName();
    var a = getArmy(n);
    var t = "[4Ordu: [f" + soldiersOf(c, n).length + " [7| [4" + modeName(a.mode);

    if (a.focus) t += " [7| Hedef: [c" + a.focus;
    if (a.cdDark > 0) t += " [7| Çökme " + secs(a.cdDark) + "s";

    return t;
}
```
