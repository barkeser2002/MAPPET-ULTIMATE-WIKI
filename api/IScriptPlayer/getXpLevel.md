# IScriptPlayer.getXpLevel

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
int getXpLevel()
```

Deneyim seviyesini döndürür.

## Örnek

```javascript
function main(c)
{
    if (c.getSubject().getXpLevel() < 10) c.getSubject().send("10. seviye gerekli.");
}
```
