# IScriptPlayer.getGameMode

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
int getGameMode()
```

Oyun kipini sayı olarak döndürür: 0 hayatta kalma, 1 yaratıcı, 2 macera, 3 izleyici.

## Örnek

```javascript
function main(c)
{
    if (c.getSubject().getGameMode() === 1) c.getSubject().send("Yaratıcı kipte kullanılamaz.");
}
```
