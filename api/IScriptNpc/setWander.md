# IScriptNpc.setWander

[← IScriptNpc](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setWander(boolean wander)
```

Boştayken rastgele gezinmeyi açar ya da kapatır.

Değer hemen kaydedilir ama çalışan NPC'ye yansımaz; NPC yeniden yüklenince (chunk ya da sunucu) işler. Hemen değiştirmek için panelde ayrı bir durum hazırlayıp `setNpcState` ile geç.

## Örnek (özgün Javadoc)

```javascript
c.getSubject().setWander(true);
```
