# mask.js — stunEnd() (satır 394)

[← mask.js](index.md) · [← Master](../../wiki.md)

```javascript
function stunEnd(c)
{
    var p = c.getServer().getPlayer(c.getValue("gmName"));

    if (p) p.sendActionBar(mappet.style("green") + "\u00c7arp\u0131lma etkisi sona erdi.");
}
```
