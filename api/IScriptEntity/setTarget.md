# IScriptEntity.setTarget

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setTarget(IScriptEntity entity)
```

Yaratığın ya da NPC'nin saldırı hedefini belirler. `null` hedefi bıraktırır.

## Örnek

```javascript
function main(c)
{
    var p = c.getSubject();
    var kurtlar = c.getServer().getEntities("@e[type=wolf]");
    var hedef = p.rayTrace(32).getEntity();

    for (var i = 0; hedef && i < kurtlar.size(); i++) kurtlar.get(i).setTarget(hedef);
}
```
