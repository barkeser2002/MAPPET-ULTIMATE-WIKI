# IScriptEntity.clearLeashHolder

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean clearLeashHolder(boolean dropLead)
```

Tasmayı çözer. `dropLead` doğruysa tasma eşyası yere düşer. Bağlıydı ve çözüldüyse `true` döner.

## Örnek

```javascript
function main(c)
{
    var hayvanlar = c.getSubject().getLeashedEntities();

    for (var i = 0; i < hayvanlar.size(); i++) hayvanlar.get(i).clearLeashHolder(true);
}
```
