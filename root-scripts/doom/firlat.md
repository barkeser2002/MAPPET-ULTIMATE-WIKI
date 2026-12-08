# doom.js — firlat() (satır 1344)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Telekineziyle tutulanlari baktigin yone firlatir
function firlat(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || !basildi(c)) return;

    var r = hazirla(c, p, true);

    if (!r) return;

    try
    {
        if (!r.tk)
        {
            bildir(p, "\u00a77Tutulan bir sey yok");

            return;
        }

        tkBirak(p, r, p.getWorld(), true);
        bekle(r, yetBul("tk"));
    }
    catch (err) { hataYaz("firlat", err); }
}
```
