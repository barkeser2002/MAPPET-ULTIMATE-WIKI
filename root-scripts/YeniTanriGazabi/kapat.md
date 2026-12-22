# YeniTanriGazabi.js — kapat() (satır 61)

[← YeniTanriGazabi.js](index.md) · [← Master](../../wiki.md)

```javascript
function kapat(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || p.getName() !== IZINLI_OYUNCU) { return; }

    p.getStates().setNumber("gz_kalkan", 0);
    komut(p, "effect @s minecraft:resistance 0");
    p.send("[Gazap] Durduruldu.");
}
```
