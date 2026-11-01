# IScriptWorld.explode

[← IScriptWorld](index.md) · [← Master](../../wiki.md)

explode(double x, double y, double z, float distance)

default void Make an explosion in this world at given coordinates, and distance that destroys blocks, damages entities but not places fire.

---

explode(double x, double y, double z, float distance, boolean blazeGround, boolean destroyTerrain)

default void Make an explosion in this world at given coordinates, and distance with options to place fire and destroy blocks.

---

explode(IScriptEntity exploder, double x, double y, double z, float distance, boolean blazeGround, boolean destroyTerrain)

void Make an explosion in this world at given coordinates, distance, and entity that caused the explosion.
