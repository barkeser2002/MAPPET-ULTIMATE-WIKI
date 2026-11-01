# IScriptNpc.setNpcSpeed

[← IScriptNpc](index.md) · [← Master](../../wiki.md)

Parça 2/7 · [önceki](setNpcSpeed.md) · [sonraki](setNpcSpeed-3.md)

isSneaking, isSprinting, kill, lockPosition, lockRotation, mount, moveTo, observe, rayTrace, rayTraceBlock,
remove, removeAllModifiers, removeModifier, removePotion, removeRepeatingCommand, setAIEnabled, setArmor,
setBoots, setBurning, setChestplate, setDimension, setFallDistance, setFullData, setHelmet, setHp,
setInvisible, setLeashHolder, setLeggings, setMainItem, setMaxHp, setModifier, setMorph, setMotion, setName,
setOffItem, setPosition, setRotations, setRotationsAI, setSpeed, setTarget, shootBBGunProjectile, swingArm,
swingArm, unlockPosition, unlockRotation

Method Detail
getMappetNpc

EntityNpc getMappetNpc()

Get Mappet entity NPC instance. BEWARE: you need to know the MCP mappings in order to directly call
methods on this instance!

But some methods might have human readable method names. Please check EntityNpc class for methods
that don't have Override annotation!

getNpcId

java.lang.String getNpcId()

Get NPC's NPC ID.

 var pos = c.getSubject().getPosition();
 var npc = c.getWorld().spawnNpc("test", pos.x, pos.y + 2, pos.z);

 // This will output "true" as long as you have an NPC configured
 // in Mappet's NPC dashboard panel
 c.send(npc.getNpcId() === "test");


getNpcState

java.lang.String getNpcState()

Get NPC's state.

 c.send(c.getSubject().getNpcState());


setNpcState

void setNpcState(java.lang.String stateId)



Set NPC's state.

 c.getSubject().setNpcState("default");


Parameters:
stateId - state ID

canPickUpLoot

void canPickUpLoot(boolean canPickUpLoot)

Make NPC can pick up stuff.

 c.getSubject().canPickUpLoot(true);


Parameters:
canPickUpLoot - true if NPC can pick up stuff, false otherwise

follow

