# IScriptEntity.getLeashedEntities

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
List<IScriptEntity> getLeashedEntities()
```

Bu varlığın tasmayla tuttuğu varlıkların listesini döndürür.

## Örnek (özgün Javadoc)

```javascript
var leashedEntities = c.getSubject().getLeashedEntities();
leashedEntities.forEach(function(leashedEntity){
    leashedEntity.kill();
});
```
