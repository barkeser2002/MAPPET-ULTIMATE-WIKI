# IScriptNpc.setDamageDelay

[← IScriptNpc](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setDamageDelay(int damageDelay)
```

İki vuruş arasındaki bekleme süresini (tick) ayarlar.

Değer hemen kaydedilir ama çalışan NPC'ye yansımaz; NPC yeniden yüklenince (chunk ya da sunucu) işler. Hemen değiştirmek için panelde ayrı bir durum hazırlayıp `setNpcState` ile geç.

## Örnek (özgün Javadoc)

```javascript
c.getSubject().setDamageDelay(5);
```
