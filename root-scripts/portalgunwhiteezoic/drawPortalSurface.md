# portalgunwhiteezoic.js — drawPortalSurface() (satır 360)

[← portalgunwhiteezoic.js](index.md) · [← Master](../../wiki.md)

```javascript
function drawPortalSurface(world, point, color) {
    var tag = mappet.createCompound();

    tag.setString("Name", "blockbuster.image");
    tag.setString("Texture", "minecraft:textures/entity/end_portal.png");
    tag.setInt("Color", color);
    tag.setBoolean("Lighting", false);
    tag.setBoolean("Shaded", false);

    var morph = mappet.createMorph(tag);
    if (!morph) return;

    world.displayMorph(
        morph, PORTAL_TICK * 4 + 1,
        point.x, point.y + 1.05, point.z,
        point.yaw * 180 / Math.PI, 0, 48
    );
}
```
