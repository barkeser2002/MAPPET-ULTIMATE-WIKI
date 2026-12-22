# IScriptPlayer.setGameMode

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setGameMode(int gameMode)
```

Oyun kipini değiştirir: 0 hayatta kalma, 1 yaratıcı, 2 macera, 3 izleyici.

## Örnek

```javascript
function main(c)
{
    c.getSubject().setGameMode(2);
}
```
