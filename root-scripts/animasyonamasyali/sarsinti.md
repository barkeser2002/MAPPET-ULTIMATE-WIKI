# animasyonamasyali.js — sarsinti() (satır 1169)

[← animasyonamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// Kamera sarsıntısı (çakılışta)
function sarsinti(p, d)
{
    if (d.sars <= 0) return;

    var genlik = 0.4 * d.sars;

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
