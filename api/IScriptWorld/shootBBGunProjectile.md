# IScriptWorld.shootBBGunProjectile

[← IScriptWorld](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IScriptEntity shootBBGunProjectile(IScriptEntity shooter, double x, double y, double z, double yaw, double pitch, String gunPropsNbtString)
```

Verilen noktadan, verilen yöne Blockbuster silah mermisi atar. Blockbuster modu ister; mod yoksa ya da atan canlı değilse `null` döner.

## Örnek

```javascript
function main(c)
{
    var s = c.getSubject();
    var pos = s.getPosition();
    var silah = '{Gun:{Damage:4.0f,Gravity:0.0f,Projectile:{Name:"block",Block:"minecraft:stone"}}}';

    c.getWorld().shootBBGunProjectile(s, pos.x, pos.y + s.getEyeHeight(), pos.z, s.getYaw(), s.getPitch(), silah);
}
```

Ayrıca bak: [IScriptEntity](../IScriptEntity/index.md)
