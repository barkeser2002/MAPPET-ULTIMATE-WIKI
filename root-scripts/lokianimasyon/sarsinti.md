# lokianimasyon.js — sarsinti() (satır 1260)

[← lokianimasyon.js](index.md) · [← Master](../../wiki.md)

```javascript
// Kamera sars\u0131nt\u0131s\u0131 (sihirli ini\u015fte hafif)
function sarsinti(p, d)
{
    if (d.sars <= 0) return;

    var genlik = 0.3 * d.sars;

    try
    {
        p.setRotations(
            Number(p.getPitch()) + (Math.random() - 0.5) * genlik,
            Number(p.getYaw()) + (Math.random() - 0.5) * genlik,
            Number(p.getYawHead()) + (Math.random() - 0.5) * genlik
        );
    }
    catch (err) {}

    d.sars--;
}
```
