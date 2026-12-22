# lokiiluzyon.js — main() (satır 1)

[← lokiiluzyon.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p.isPlayer())
    {
        return;
    }

    var pos = p.getPosition();
    var npc = c.getWorld().spawnNpc("illusion", "default", pos.x, pos.y, pos.z);

    /* Skin / morph */
    try
    {
        var morph = p.getMorph();
        if (morph != null)
        {
            npc.setMorph(morph);
        }
    }
    catch (e) {}

    /* Baktığın yön: pitch (aşağı/yukarı), yaw (gövde), yaw head (kafa) */
    try
    {
        npc.setRotations(p.getPitch(), p.getYaw(), p.getYawHead());
    }
    catch (e) {}

    /* Can */
    try
    {
        npc.setHp(p.getHp());
    }
    catch (e) {}

    /* Elindeki eşya */
    try
    {
        npc.setMainItem(p.getMainItem());
    }
    catch (e) {}

    c.executeCommand("gamemode 3 OyuncuAdi");
}
```
