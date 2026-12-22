# NPCPolat.js — modBaslat() (satır 814)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Modu ayarlar ve döngüyü yeniden başlatır (eski döngü kendini bitirir)
function modBaslat(c, mod, hedefUuid)
{
    var player = c.getSubject();
    var states = player.getStates();
    var pos = player.getPosition();
    var look = player.getLook();
    var ll = Math.sqrt(look.x * look.x + look.z * look.z);

    states.add(KEY_LOOP, 1);
    states.setString(KEY_MODE, mod);
    states.setString(KEY_HEDEF, hedefUuid || "");
    states.setNumber(KEY_LASTHP, player.getHp());

    if (mod === "dur") return;

    c.setValue("loop", states.getNumber(KEY_LOOP));
    c.setValue("hpmap", "{}");
    c.setValue("hsayac", 0);
    c.setValue("n", 0);
    c.setValue("px", pos.x);
    c.setValue("pz", pos.z);
    c.setValue("hx", ll > 0.01 ? look.x / ll : 0);
    c.setValue("hz", ll > 0.01 ? look.z / ll : 1);
    c.scheduleScript("botTick", 1);
}
```
