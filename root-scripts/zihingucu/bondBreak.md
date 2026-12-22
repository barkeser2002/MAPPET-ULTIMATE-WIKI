# zihingucu.js — bondBreak() (satır 603)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
function bondBreak(c, p)
{
    var n = bondName(p);

    if (n.length === 0) return false;

    var o = c.getServer().getPlayer(n);

    p.getStates().setString("mz.bond", "");

    if (o)
    {
        o.getStates().setString("mz.bond", "");
        o.send(CHAT + "\u00a77" + nm(p) + " zihin ba\u011f\u0131n\u0131 kopard\u0131.");
    }

    p.send(CHAT + "\u00a77Zihin ba\u011f\u0131n\u0131 kopard\u0131n.");

    return true;
}
```
