# zihingucu.js — bondLine() (satır 625)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
// ba\u011f bilgisi satiri (aksiyon cubugu icin)
function bondLine(c, p)
{
    var o = bondPartner(c, p);

    if (!o) return "";

    if (o.getDimension() !== p.getDimension()) return "\u00a76\u21c4 " + nm(o) + " \u00a78(farkl\u0131 boyut)";

    var d = Math.round(dist3(p.getPosition(), o.getPosition()));

    return "\u00a76\u21c4 " + nm(o) + " " + arrowTo(p, o.getPosition()) + " \u00a77" + d + "m \u00a7c\u2764" + Math.round(o.getHp()) + "/" + Math.round(o.getMaxHp());
}
```
