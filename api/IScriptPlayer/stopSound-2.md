# IScriptPlayer.stopSound

[← IScriptPlayer](index.md) · [← Master](../../wiki.md)

Parça 2/11 · [önceki](stopSound.md) · [sonraki](stopSound-3.md)

setChestplate, setDimension, setFallDistance, setFullData, setHelmet, setHp, setInvisible, setLeashHolder,
setLeggings, setMainItem, setMaxHp, setModifier, setMorph, setMotion, setName, setOffItem, setPosition,
setRotations, setRotationsAI, setSpeed, setTarget, shootBBGunProjectile, swingArm, swingArm, unlockPosition,
unlockRotation

Method Detail
getMinecraftPlayer

EntityPlayerMP getMinecraftPlayer()

Get Minecraft player entity instance. BEWARE: you need to know the MCP mappings in order to directly
call methods on this instance!



getGameMode

int getGameMode()

Get player's game mode.

 // Assuming that c.getSubject() is a player
 var player = c.getSubject();
 var gamemode = player.getGameMode();

 if (gamemode === 0)
 {
 player.send("You're in survival mode!");
 }


Returns:
Player's game mode as an integer, 0 is survival, 1 is creative, 2 is adventure , and 3 is spectator.

setGameMode

void setGameMode(int gameMode)

Set player's game mode.

 // Assuming that c.getSubject() is a player
 var player = c.getSubject();
 var gamemode = c.getSubject().getGameMode();

 // When player exits the mining region, set their game mode back to adventure
 if (gamemode === 0 && !player.getStates().has("region.mining_factory"))
 {
 player.setGameMode(2);
 }


Parameters:
gameMode - Player's game mode 0 is survival, 1 is creative, 2 is adventure , and 3 is spectator.

getInventory

IScriptInventory getInventory()

Get player's inventory.

 // Assuming that c.getSubject() is a player
 var inventory = c.getSubject().getInventory();
 var item = mappet.createItem("minecraft:diamond_sword");

 // This will change the first slot in the hotbar to a diamond sword
