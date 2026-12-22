# IScriptNpc.setLookAround

[← IScriptNpc](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setLookAround(boolean lookAround)
```

Boştayken etrafa bakınmayı açar ya da kapatır.

Değer hemen kaydedilir ama çalışan NPC'ye yansımaz; NPC yeniden yüklenince (chunk ya da sunucu) işler. Hemen değiştirmek için panelde ayrı bir durum hazırlayıp `setNpcState` ile geç.

## Örnek (özgün Javadoc)

```javascript
c.getSubject().setLookAround(true);
```
