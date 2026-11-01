# KlonlanmaLal.js — createNpcClone() (satır 211)

[← KlonlanmaLal.js](index.md) · [← Master](../../wiki.md)

```javascript
function createNpcClone(c, owner, x, y, z, index) {
    try {
        var mcWorld = c.getWorld().getMinecraftWorld();
        var npcData = new Npc();
        npcData.setId(NPC_ID);

        var st = new NpcState();
        st.stateName.set("default");
        st.id.set(NPC_ID);
        st.invincible.set(true);
        st.killable.set(false);
        st.canFallDamage.set(false);
        st.canGetBurned.set(false);
        st.speed.set(jfloat(4.5));
        st.pathDistance.set(jfloat(0.0));
        st.lookAtPlayer.set(false);
        st.lookAround.set(false);
        st.wander.set(false);
        st.alwaysWander.set(false);
        st.canSwim.set(true);
        st.shadowSize.set(jfloat(0.6));
        st.morph = playerVisualMorph(owner);

        npcData.states.put("default", st);

        var entity = new EntityNpc(mcWorld);
        entity.setPosition(x, y, z);
        entity.setNpc(npcData, st);
        entity.world.spawnEntity(entity);
        entity.initialize();

        var clone = new ScriptNpc(entity);
        setupCommonClone(clone, owner, index);

        try { entity.setSilent(true); } catch (e1) {}

        return { entity: clone, error: "" };
    } catch (e) {
        return { entity: null, error: String(e) };
    }
}
```
