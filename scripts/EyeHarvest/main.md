# EyeHarvest.js — main() (satır 1)

[← EyeHarvest.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    var s = c.getSubject();
    var morph = s.getMorph();
    if (!morph) return;

    var nbt = mappet.toNBT(morph);
    var settings = nbt.getCompound("Settings");
    var mevcutHP = settings.getInt("HP");

    if (mevcutHP >= 2000) return;

    var yeniHP = mevcutHP + 200;
    if (yeniHP > 2000) yeniHP = 2000;

    settings.setInt("HP", yeniHP);
    var yeniMorph = mappet.createMorph(nbt);
    s.setMorph(yeniMorph);
}
```
