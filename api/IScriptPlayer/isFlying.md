# IScriptPlayer.isFlying

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean isFlying()
```

Oyuncu şu anda uçuyor mu, söyler.

## Örnek

```javascript
function main(c)
{
    if (c.getSubject().isFlying()) c.getSubject().send("Önce yere in!");
}
```
