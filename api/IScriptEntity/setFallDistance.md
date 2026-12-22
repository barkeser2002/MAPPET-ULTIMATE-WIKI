# IScriptEntity.setFallDistance

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setFallDistance(float distance)
```

Düşme mesafesini değiştirir. 0 vermek düşme hasarını sıfırlar; ışınlama ve fırlatmadan sonra kullanılır.

## Örnek

```javascript
function main(c)
{
    var s = c.getSubject();

    s.setMotion(0, 1.5, 0);
    c.scheduleScript(33, function (c) { c.getSubject().setFallDistance(0); }); // yere inmeden hemen önce
}
```
