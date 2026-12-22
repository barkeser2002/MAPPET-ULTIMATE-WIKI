# IScriptPlayer.getFactions

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
Set<String> getFactions()
```

Oyuncunun fraksiyon adlarını Java `Set` olarak döndürür.

## Örnek

```javascript
function main(c)
{
    if (c.getSubject().getFactions().contains("muhafizlar")) c.getSubject().send("Kapıdan geçebilirsin.");
}
```
