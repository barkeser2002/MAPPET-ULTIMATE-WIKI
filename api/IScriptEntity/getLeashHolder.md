# IScriptEntity.getLeashHolder

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IScriptEntity getLeashHolder()
```

Tasmayı tutan varlığı döndürür; bağlı değilse `null`.

## Örnek (özgün Javadoc)

```javascript
//in scripted item (player: on entity interaction)
//this leashes the entity to the player if it is not already leashed
function main(c)
{
    var player = c.getSubject();
    var entity = c.getObject();
    if (entity.getLeashHolder()!=null) return;
    c.scheduleScript(0, function (c)
    {
        entity.setLeashHolder(player);
    });
}
```
