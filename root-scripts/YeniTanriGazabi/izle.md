# YeniTanriGazabi.js — izle() (satır 170)

[← YeniTanriGazabi.js](index.md) · [← Master](../../wiki.md)

```javascript
function izle(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || p.getName() !== IZINLI_OYUNCU) { return; }

    var d = p.getStates();

    if (d.getNumber("gz_kalkan") !== 1) { return; }

    var hp = p.getHp();

    if (hp <= 0)
    {
        d.setNumber("gz_kalkan", 0);
        return;
    }

    var pos = p.getPosition();
    var x = pos.x, y = pos.y, z = pos.z;
    var n = d.getNumber("gz_n");
    var son = d.getNumber("gz_son");

    if (hp < son - 0.05)
    {
        // Hasar alindi: cani aninda geri doldur, hasari vurana yolla
        var alinan = son - hp;
        var orijinal = (alinan / KALAN_ORAN) * CARPAN;

        p.setHp(son);

        if (DEBUG === 1)
        {
            p.send("\u00a77[Gazap] Hasar algilandi: " + sayi(alinan) + " -> vurana " + sayi(orijinal));
        }

        yansit(p, orijinal, x, y, z);
    }
    else
    {
        d.setNumber("gz_son", hp);
    }

    if (n % GORUNUM_ARALIK === 0)
    {
        kalkanCiz(p, x, y, z, n);
    }

    if (n >= SURE)
    {
        d.setNumber("gz_kalkan", 0);
        komut(p, "effect @s minecraft:resistance 0");
        ses(p, "block.beacon.deactivate", x, y, z, 4, 0.6);
        parcacik(p, "largesmoke", x, y + 1, z, 1, 1, 1, 0.05, 20);
        p.send("\u00a76* Gazap diner...");
        return;
    }

    d.setNumber("gz_n", n + 1);
    c.scheduleScript(SCRIPT_ADI, "izle", 1);
}
```
