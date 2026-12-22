# IScriptEntity.isLivingBase

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean isLivingBase()
```

Varlık canlı mı (oyuncu, NPC, yaratık), söyler. Can, iksir ve zırh yöntemleri yalnızca canlılarda işler; yakındaki varlıkları tararken eşya ve okları elemek için kullan.

## Örnek

```javascript
function main(c)
{
    var s = c.getSubject();
    var pos = s.getPosition();
    var liste = c.getWorld().getEntities(pos.x, pos.y, pos.z, 6);

    for (var i = 0; i < liste.size(); i++)
    {
        var e = liste.get(i);

        if (e.isLivingBase() && !e.isSame(s)) e.damageAs(s, 4);
    }
}
```
