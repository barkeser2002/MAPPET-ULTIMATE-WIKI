# IScriptNpc.setPathDistance

[← IScriptNpc](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setPathDistance(float sightRadius)
```

Yol bulma mesafesini değiştirir; "oyuncuya bak" seçeneğinin görüş mesafesini de belirler.

Değer hemen kaydedilir ama çalışan NPC'ye yansımaz; NPC yeniden yüklenince (chunk ya da sunucu) işler. Hemen değiştirmek için panelde ayrı bir durum hazırlayıp `setNpcState` ile geç.

## Örnek (özgün Javadoc)

```javascript
c.getSubject().setPathDistance(10);
```
