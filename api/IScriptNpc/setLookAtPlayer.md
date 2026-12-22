# IScriptNpc.setLookAtPlayer

[← IScriptNpc](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setLookAtPlayer(boolean lookAtPlayer)
```

Yakındaki oyuncuya bakmayı açar ya da kapatır. Mesafesi `setPathDistance` ile belirlenir.

Değer hemen kaydedilir ama çalışan NPC'ye yansımaz; NPC yeniden yüklenince (chunk ya da sunucu) işler. Hemen değiştirmek için panelde ayrı bir durum hazırlayıp `setNpcState` ile geç.

## Örnek (özgün Javadoc)

```javascript
c.getSubject().setLookAtPlayer(true);
```
