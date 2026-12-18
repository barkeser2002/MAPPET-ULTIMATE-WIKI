# doom.js — botUret() (satır 4613)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function botUret(p, r, w, yer)
{
    var npc = null;

    try { npc = w.spawnNpc(CFG.botSablon, CFG.botDurum, yer.x, yer.y, yer.z); } catch (err) { npc = null; }

    if (!npc)
    {
        try { npc = w.spawnNpc("illusion", "default", yer.x, yer.y, yer.z); } catch (e2) { npc = null; }
    }

    if (!npc) return null;

    var seri = seriUret();

    // Sira onemli: durum ayarlari morph'u ve cani sablona dondurebilir, o yuzden once onlar
    try { npc.follow(r.ad); } catch (e3) {}

    try
    {
        npc.setWander(false);
        npc.setNpcSpeed(CFG.botHiz);
        npc.setDamage(CFG.botHasar);
        npc.setPathDistance(32);
        npc.setKillable(true);
        npc.setInvincible(false);
        npc.canPickUpLoot(false);
    }
    catch (e4) {}

    try
    {
        var morph = p.getMorph();

        if (morph) npc.setMorph(morph);
    }
    catch (e5) {}

    try { npc.setName("Doombot " + seri); } catch (e6) {}
    try { npc.setMaxHp(CFG.botCan); npc.setHp(CFG.botCan); } catch (e7) {}
    try { npc.setRotations(0, Number(p.getYaw()), Number(p.getYaw())); } catch (e8) {}
    try { npc.getStates().setString("doom_sahip", r.id); } catch (e9) {}

    fxBotCagir(r, w, yer);
    return { e: npc, id: kimlik(npc), bitis: r.t + CFG.botSure, seri: seri, atis: r.t + 20 };
}
```
