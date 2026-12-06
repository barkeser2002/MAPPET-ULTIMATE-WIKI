# IScriptEntity.hasPotion

[← IScriptEntity](index.md) · [← Master](../../wiki.md)

hasPotion(Potion potion)

boolean Check whether given potion effect is present on this entity.

Attention: potion effects work only with living base entities, so check for isLivingBase()! You can get the potion effect using IScriptFactory.getPotion(String).

Örnek (Javadoc):

```javascript
var slowness = mappet.getPotion("slowness");
var subject = c.getSubject();

if (subject.hasPotion(slowness))
{
    subject.send("You're kind of slow, my dude...");
}
```

Scriptte kullanım: dovus.js → [iksirKaldir()](../../root-scripts/dovus/iksirKaldir.md)
