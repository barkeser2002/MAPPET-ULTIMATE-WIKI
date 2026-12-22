# athenastore.js — main() (satır 1063)

[← athenastore.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  GİRİŞ NOKTASI
// ---------------------------------------------------
function main(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        if (ACILIS_SESI)
        {
            try
            {
                var pos = p.getPosition();

                p.playSound("minecraft:block.enchantment_table.use", Number(pos.x), Number(pos.y), Number(pos.z), 0.6, 1.3);
            }
            catch (e1) {}
        }

        magazaAc(c);
    }
    catch (err)
    {
        hataBildir(c, "main", err);
    }
}
```
