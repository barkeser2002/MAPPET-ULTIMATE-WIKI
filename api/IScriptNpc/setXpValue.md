# IScriptNpc.setXpValue

[← IScriptNpc](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
float setXpValue(int xp)
```

Öldürülünce verdiği deneyimi ayarlar ve yeni değeri döndürür.

Değer hemen kaydedilir ama çalışan NPC'ye yansımaz; NPC yeniden yüklenince (chunk ya da sunucu) işler. Hemen değiştirmek için panelde ayrı bir durum hazırlayıp `setNpcState` ile geç.

## Örnek (özgün Javadoc)

```javascript
c.getSubject().setXpValue(10);
```
