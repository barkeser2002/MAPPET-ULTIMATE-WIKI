# IScriptEntity.moveTo

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void moveTo(String interpolation, int durationTicks, double x, double y, double z, boolean disableAI)
```

Varlığı verilen sürede hedefe kaydırır; geçişin biçimini `interpolation` belirler.

- `durationTicks`: süre (20 tick = 1 saniye)
- `disableAI`: hareket boyunca yapay zekâ kapatılsın mı. Oyuncuda ve zırh askısında `false` ver.

Geçiş türleri: `linear` ile `quad`, `cubic`, `exp`, `back`, `elastic`, `bounce`, `sine`, `quart`, `quint` adlarının `_in`, `_out`, `_inout` biçimleri.

Son adım hedefe tam varmaz; tam oturtmak için süre bitince `setPosition` çağır.

## Örnek

```javascript
function main(c)
{
    var s = c.getSubject();
    var pos = s.getPosition();

    s.moveTo("quad_out", 30, pos.x, pos.y + 5, pos.z, false);
}
```
