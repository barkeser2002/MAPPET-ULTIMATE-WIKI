# IScriptEntity.getEyeHeight

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
float getEyeHeight()
```

Gözün ayaktan yüksekliğini döndürür (oyuncuda 1.62, eğilince daha az). Mermi ve parçacık başlangıcı için konuma eklenir.

## Örnek

```javascript
function main(c)
{
    var s = c.getSubject();
    var pos = s.getPosition();

    s.send("Göz hizası: " + (pos.y + s.getEyeHeight()));
}
```
