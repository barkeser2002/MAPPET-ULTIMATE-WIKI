# doom.js — hizTus() (satır 1809)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function hizTus(p, r)
{
    if (!r.ucus)
    {
        bildir(p, "\u00a77Once ucusu ac");

        return;
    }

    r.ucusKademe = (r.ucusKademe + 1) % CFG.ucusHiz.length;
    p.setFlySpeed(CFG.ucusHiz[r.ucusKademe]);

    ses(p.getWorld(), "entity.firework.launch", konum(p), 0.5, 0.9 + r.ucusKademe * 0.35);
    bildir(p, "\u00a77Ucus hizi \u00a7b" + (r.ucusKademe + 1) + "\u00a77/" + CFG.ucusHiz.length);
}
```
