# uzaytasi.js — uzBoyutDuzelt() (satır 724)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function uzBoyutDuzelt(c)
{
    try
    {
        var p0 = c.getSubject();

        if (p0 === null || p0 === undefined) return;

        var p = c.getServer().getPlayer(String(p0.getName()));

        if (p === null || p === undefined) return;

        var d = jOku(p, "uz_bd", null);

        if (d === null || Number(p.getDimension()) !== Number(d.d)) return;

        var w = p.getWorld();
        var enUst = Number(d.d) === -1 ? 120 : 250;
        var g = guvenliAra(w, Math.floor(d.x), Math.floor(d.z), d.d === 1 ? 70 : Math.max(10, d.y), enUst);

        if (g !== null) p.setPosition(g.x, g.y, g.z);

        ayarMetinYaz(p, "uz_bd", "");
    }
    catch (err) { hataGoster(c, "boyutduzelt", err); }
}
```
