# IScriptPlayer.closeAllHUD

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void closeAllHUD()
```

Oyuncunun bütün HUD sahnelerini kapatır. Başka scriptlerin HUD'ları da gider.

## Örnek

```javascript
function main(c)
{
    c.getSubject().closeAllHUD();
}
```
