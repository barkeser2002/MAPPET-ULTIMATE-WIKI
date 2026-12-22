# soldierboy.js — cvUygula() (satır 473)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

```javascript
function cvUygula(c, h)
{
    var hs = h.getStates();
    var ad = String(h.getName());

    hs.setNumber("cv_yok", 0);
    hs.setNumber("cv_v", 1);

    for (var i = 0; i < AYAR.geriKomutlar.length; i++)
    {
        try { c.executeCommand("/" + String(AYAR.geriKomutlar[i]).replace(/\{player\}/g, ad)); } catch (e1) { }
    }

    var w = h.getWorld();
    var pos = h.getPosition();

    for (var k = 0; k < 40; k++) toz(w, pos.x + rnd(-0.5, 0.5), pos.y + rnd(0, 2), pos.z + rnd(-0.5, 0.5), k % 2 ? CYAN : MAVI);

    ses(w, "minecraft:entity.player.levelup", pos.x, pos.y, pos.z, 0.8, 1.2);

    try
    {
        h.sendTitleDurations(10, 80, 30);
        h.sendTitle(SS + "b" + SS + "lB\u0130LE\u015e\u0130K V GER\u0130 VER\u0130LD\u0130");
        h.sendSubtitle(SS + "7G\u00fc\u00e7lerin sana geri d\u00f6nd\u00fc.");
    }
    catch (e2) { }
}
```
