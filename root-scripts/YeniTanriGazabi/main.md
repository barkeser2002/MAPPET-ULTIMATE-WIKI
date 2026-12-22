# YeniTanriGazabi.js — main() (satır 20)

[← YeniTanriGazabi.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) { return; }

    if (p.getName() !== IZINLI_OYUNCU)
    {
        p.send("[Gazap] Bu komutu kullanma iznin yok.");
        return;
    }

    var d = p.getStates();

    if (d.getNumber("gz_kalkan") === 1)
    {
        p.send("[Gazap] Zaten calisiyor.");
        return;
    }

    var pos = p.getPosition();
    var x = pos.x, y = pos.y, z = pos.z;

    d.setNumber("gz_kalkan", 1);
    d.setNumber("gz_n", 0);
    d.setNumber("gz_son", p.getHp());
    d.setNumber("gz_hata", 0);

    komut(p, "effect @s minecraft:resistance " + Math.ceil(SURE / 20) + " " + DIRENC + " true");

    ses(p, "entity.enderdragon.growl", x, y, z, 6, 0.5);
    ses(p, "block.beacon.activate", x, y, z, 5, 0.5);
    ses(p, "entity.lightning.thunder", x, y, z, 6, 0.8);
    parcacik(p, "hugeexplosion", x, y + 1, z, 0, 0, 0, 1, 1);
    parcacik(p, "totem", x, y + 1, z, 0.5, 1, 0.5, 0.5, 60);

    p.send("\u00a76\u00a7l* YEN\u0130 TANRININ GAZABI!");

    c.scheduleScript(SCRIPT_ADI, "izle", 1);
}
```
