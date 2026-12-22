# sandikbypolat.js — inisEfekti() (satır 174)

[← sandikbypolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function inisEfekti(c)
{
    var x = c.getValue("sx");
    var y = c.getValue("sy");
    var z = c.getValue("sz");

    if (x === null || x === undefined) return;

    var metin = "§6[AirDrop] §fSandık indi! §7Koordinat: §e" +
        Math.round(x) + ", " + Math.round(y) + ", " + Math.round(z);

    yakinlara(c, x, y, z, metin, "minecraft:block.anvil.land", 2.0);

    if (AYAR.herkeseBildir) c.send(metin);

    if (AYAR.havaiFisek)
    {
        c.executeCommand('/summon minecraft:fireworks_rocket ' +
            x + ' ' + (y + 0.5) + ' ' + z +
            ' {LifeTime:20,FireworksItem:{id:"minecraft:fireworks",Count:1b,Damage:0,' +
            'tag:{Fireworks:{Flight:1b,Explosions:[{Type:1b,Colors:[I;11743532],Flicker:1b,Trail:1b}]}}}}');
    }

    isikSutunu(c, 0);
}
```
