# IScriptPlayer.getXpPoints

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
int getXpPoints()
```

Şimdiki seviyenin içindeki deneyim puanını döndürür (toplam puan değil).

## Örnek

```javascript
function main(c)
{
    var p = c.getSubject();

    p.send("Seviye " + p.getXpLevel() + ", puan " + p.getXpPoints());
}
```
