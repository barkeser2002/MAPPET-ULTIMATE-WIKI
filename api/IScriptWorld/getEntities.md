# IScriptWorld.getEntities

[← IScriptWorld](index.md) · [← Master](../../wiki.md)

getEntities(double x, double y, double z, double radius)

java.util.List<IScriptEntity> Get entities within the sphere specified by given coordinates and radius in this world.

---

getEntities(double x1, double y1, double z1, double x2, double y2, double z2)

java.util.List<IScriptEntity> Get entities within the box specified by given coordinates in this world.

---

getEntities(double x1, double y1, double z1, double x2, double y2, double z2, boolean ignoreVolumeLimit)

java.util.List<IScriptEntity> Get entities within the box specified by given coordinates in this world ignoring the volume limit.
