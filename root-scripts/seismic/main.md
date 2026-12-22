# seismic.js — main() (satır 45)

[← seismic.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    var subject = c.getSubject();
    var world = c.getWorld();

    if (!subject || !world)
    {
        return;
    }

    var pos = subject.getPosition();
    var look = subject.getLook();

    // Bakılan yönü yatay düzlemde normalize edip en yakın 8 yöne yuvarla
    // (böylece yarık düzgün, tek bir hat üzerinde ilerler)
    var len = Math.sqrt(look.x * look.x + look.z * look.z);
    var dx = len < 0.0001 ? 0 : look.x / len;
    var dz = len < 0.0001 ? 1 : look.z / len;

    var stepX = dx > 0.35 ? 1 : (dx < -0.35 ? -1 : 0);
    var stepZ = dz > 0.35 ? 1 : (dz < -0.35 ? -1 : 0);

    if (stepX === 0 && stepZ === 0)
    {
        stepZ = 1;
    }

    var startX = Math.floor(pos.x);
    var startY = Math.floor(pos.y) - 1; // oyuncunun bastığı blok
    var startZ = Math.floor(pos.z);

    for (var i = 1; i <= MAX_LENGTH; i++)
    {
        scheduleColumn(c, startX + stepX * i, startY, startZ + stepZ * i, stepX, stepZ, i);
    }
}
```
