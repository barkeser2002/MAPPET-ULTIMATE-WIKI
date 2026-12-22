# IScriptNpc.setAttackRange

[← IScriptNpc](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setAttackRange(float sightDistance)
```

Durumdaki `SightDistance` ayarını yazar. Bu sürümde hiçbir davranış bu değeri okumaz: ne vuruş menzili ne de hedef görme mesafesi değişir. Hedef arama mesafesi yol bulma mesafesidir (`setPathDistance`).

## Örnek (özgün Javadoc)

```javascript
c.getSubject().setAttackRange(5);
```
