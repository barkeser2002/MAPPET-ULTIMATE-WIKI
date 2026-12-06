# IScriptEntity.setMotion

[← IScriptEntity](index.md) · [← Master](../../wiki.md)

setMotion(double x, double y, double z)

void Set entity's motion.

Örnek (Javadoc):

```javascript
var motion = c.getSubject().getMotion();

if (motion.y < 0)
{
    // Reverse the falling motion into a jumping up motion
    c.getSubject().setMotion(motion.x, -motion.y, motion.z);
}
```

Not: `dovus.js` hızı sıfırlamak için `setVelocity(0, 0, 0)` adını dener (typeof ile korumalı); bu ad Javadoc'ta yok, belgeli karşılığı `setMotion`'dır.

Scriptte kullanım: dovus.js → [dovusBaslat()](../../root-scripts/dovus/dovusBaslat-3.md)
