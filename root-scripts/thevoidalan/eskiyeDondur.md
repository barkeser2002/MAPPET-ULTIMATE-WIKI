# thevoidalan.js — eskiyeDondur() (satır 111)

[← thevoidalan.js](index.md) · [← Master](../../wiki.md)

```javascript
function eskiyeDondur(c, o)
{
    var eski = "";

    try { eski = o.getStates().getString("ri_eski"); } catch (err) {}

    // Eski morph yoksa null = normal skin
    o.setMorph(eski ? mappet.createMorph(eski) : null);

    karanlikAl(c, o);
}
```
