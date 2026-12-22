# zihingucu.js — endRead() (satır 797)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
function endRead(p, L, why)
{
    if (!L.read) return;

    var n = L.read.name, tn = L.read.tname;

    L.read = null;
    p.sendActionBar("");
    p.send(CHAT + "Zihin okumas\u0131 bitti: \u00a7d" + n + " \u00a78(" + why + ")");

    if (tn) readersRemove(tn, nm(p), worldTime(p));
}
```
