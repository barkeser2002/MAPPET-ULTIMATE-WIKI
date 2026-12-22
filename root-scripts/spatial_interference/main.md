# spatial_interference.js — main() (satır 1784)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  GİRİŞ NOKTALARI
// ---------------------------------------------------
function main(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        if (!yetkiliMi(p))
        {
            p.send(S + "c[Spatial Interference] " + S + "fBu panele erişim yetkin yok.");

            return;
        }

        ensureLoop(c);
        panelAc(c);
    }
    catch (err)
    {
        hataBildir(c, "main", err);
    }
}
```
